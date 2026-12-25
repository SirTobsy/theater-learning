---
name: sql-database-rules
description: Rules for working with SQL databases in any language. Use when writing or reviewing SQL queries, repositories, ORM code, migrations, indexes, transactions, or schema changes, and before running queries against a database (terminal, MCP, or database client).
---
<!-- updated: 2026-12-14 -->

# SQL Database Rules

Rules for working with SQL databases. These cover query safety, performance, schema discovery, and working with ORMs and migration tools.

This file lists every rule by name with a one-line summary. The rationale and the ❌/✅ examples live in `references/`. **Before applying a rule you are unsure about, or when working in one of the areas below, read the matching reference file.**

---

## Query Safety

Read [references/query-safety.md](references/query-safety.md) when writing raw SQL, running multi-step writes, executing destructive statements, or changing the schema.

- **Use Prepared Statements — Prevent SQL Injection**: use parameterized queries and never concatenate input into SQL.
- **Never Modify Schema at Runtime**: schema changes only happen through versioned migration files.
- **Use Transactions for Related Operations**: wrap dependent writes so they succeed or roll back together.
- **Be Extremely Careful With Destructive Operations**: before `DROP` / `TRUNCATE` / an unscoped `DELETE`, check the database, preview with `SELECT`, and **ask for permission**.

## Schema & Performance

Read [references/schema-performance.md](references/schema-performance.md) when writing migrations, adding indexes, tuning queries, or discovering the database schema.

- **Follow ORM and Migration Conventions**: use the project's ORM/migration tooling and match the existing migration files.
- **Be Intentional With Indexes**: add an index only for a slow query you have identified and that no existing index covers.
- **Minimize Query Cost**: no `SELECT *`, filter early, avoid N+1, paginate large results.
- **Discover the Schema — Use Database Access**: check real tables and columns against the database instead of guessing from code.
