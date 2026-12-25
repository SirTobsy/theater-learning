# Query Safety

Read this when writing raw SQL, running multi-step writes, executing destructive statements, or changing the schema.

---

### Use Prepared Statements — Prevent SQL Injection

When writing raw SQL or using low-level query methods provided by libraries or frameworks, always use prepared statements with parameterized queries. Never concatenate user input into SQL strings.

❌ BAD

```typescript
const query = `SELECT * FROM users WHERE email = '${email}'`;
await db.execute(query);
```

```php
$query = "SELECT * FROM users WHERE email = '" . $email . "'";
$db->query($query);
```

✅ GOOD

```typescript
const query = `SELECT * FROM users WHERE email = ?`;
await db.execute(query, [email]);
```

```php
$stmt = $db->prepare("SELECT * FROM users WHERE email = :email");
$stmt->execute(['email' => $email]);
```

---

### Never Modify Schema at Runtime

Database schema changes (creating tables, adding columns, altering constraints, dropping indexes) must **only** happen through migration files — never through application runtime code. Migrations are versioned, reviewable, and reversible. Direct schema changes at runtime bypass all of that and lead to inconsistent environments, data loss, and unreproducible bugs.

❌ BAD

```typescript
// Inside application code / service
await db.execute("ALTER TABLE users ADD COLUMN phone VARCHAR(20)");
await db.execute("CREATE INDEX idx_users_email ON users(email)");
```

✅ GOOD

```
// migration file: 2025_04_13_add_phone_to_users
ALTER TABLE users ADD COLUMN phone VARCHAR(20);
CREATE INDEX idx_users_email ON users(email);
```

---

### Use Transactions for Related Operations

When multiple database operations depend on each other or must succeed or fail together, wrap them in a transaction. This ensures data consistency — if any step fails, all changes are rolled back.

❌ BAD

```typescript
await db.execute("UPDATE accounts SET balance = balance - 100 WHERE id = 1");
await db.execute("UPDATE accounts SET balance = balance + 100 WHERE id = 2");
// If the second query fails, the first change persists — money vanishes
```

✅ GOOD

```typescript
await db.beginTransaction();
try {
  await db.execute("UPDATE accounts SET balance = balance - 100 WHERE id = 1");
  await db.execute("UPDATE accounts SET balance = balance + 100 WHERE id = 2");
  await db.commit();
} catch (error) {
  await db.rollback();
  throw error;
}
```

Use transactions when:

- Transferring data between records (e.g., balance transfers)
- Creating related records that reference each other
- Performing multi-step updates that must be atomic
- Any operation where partial completion would leave data inconsistent

---

### Be Extremely Careful With Destructive Operations

Operations like `DROP`, `TRUNCATE`, and `DELETE` without a `WHERE` clause can cause irreversible data loss. Treat them with extreme caution.

**In application code:** These operations are rarely appropriate. If needed, ensure they are protected by confirmation flows or explicit safeguards.

**When executing directly (terminal, MCP, database client):** Always ask for explicit confirmation before running destructive queries. Double-check the target table and any `WHERE` clause. Never run `DELETE` or `UPDATE` without a `WHERE` clause unless you genuinely intend to affect all rows.

Before executing:

- Verify you are connected to the correct database (not production by accident)
- Review the query for typos in table or column names
- For `DELETE`/`UPDATE`, run a `SELECT` with the same `WHERE` clause first to preview affected rows
- Ask for permission before executing
