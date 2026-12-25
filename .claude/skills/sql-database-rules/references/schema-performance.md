# Schema & Performance

Read this when writing migrations, adding indexes, tuning queries, or discovering the database schema.

---

### Follow ORM and Migration Conventions

Use the migration and schema management patterns provided by the project's ORM or framework. Do not reinvent migration tooling. Follow the library's conventions for naming, structure, and execution order.

When unsure about conventions, scan existing migration files in the project to match the established patterns.

---

### Be Intentional With Indexes

Do not add indexes speculatively or "just in case." Indexes cost storage and degrade write performance (every INSERT, UPDATE, DELETE must also update the index). Only add an index when a real, measurable query performance advantage exists.

Before suggesting an index:

- Identify the slow query and verify it would benefit from the index
- Check if an existing index already covers the use case
- Consider composite indexes over multiple single-column indexes when queries filter on multiple columns together

---

### Minimize Query Cost

Write queries that help the database's query optimizer work efficiently:

- Select only the columns you need — avoid `SELECT *` in production code
- Use appropriate `WHERE` clauses to reduce the result set early
- Be mindful of N+1 query problems — use eager loading or joins where the ORM supports it
- Use pagination for large result sets

---

### Discover the Schema — Use Database Access

When working with database-related code, connect to the actual database (or use an MCP server with database access) to discover the real schema. Do not guess column names, types, or relationships from code alone.

Use schema discovery to:

- Verify table and column names before writing queries
- Understand existing indexes and constraints
- Suggest targeted improvements based on actual schema and query patterns
