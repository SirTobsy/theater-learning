# Classes & Modules

Read this when writing classes, or organizing modules, exports, and barrel files.


### Declare Visibility Modifiers for Non-Public Members

Declare `private` or `protected` on class members that should not be part of the public API. Explicit visibility makes intent clear and prevents accidental exposure. Declaring `public` explicitly is optional — TypeScript defaults to public, and omitting it reduces noise.

❌ BAD

```typescript
class OrderService {
  db: Database;
  logger: Logger;

  constructor(db: Database, logger: Logger) {
    this.db = db;
    this.logger = logger;
  }

  createOrder(data: OrderData): Promise<Order> { /* ... */ }
  buildQuery(data: OrderData): string { /* ... */ }
}
```

✅ GOOD

```typescript
class OrderService {
  private readonly db: Database;
  private readonly logger: Logger;

  constructor(db: Database, logger: Logger) {
    this.db = db;
    this.logger = logger;
  }

  createOrder(data: OrderData): Promise<Order> { /* ... */ }
  private buildQuery(data: OrderData): string { /* ... */ }
}
```

---

### Initialize Class Properties at Construction

Declare and initialize class properties in the constructor. Do not leave properties uninitialized or assign them later via methods — it creates ambiguity about when the property becomes valid and can lead to runtime errors.

❌ BAD

```typescript
class UserRepository {
  private db: Database;
  private cache: Cache;

  // db and cache are assigned later somewhere — unclear when
}
```

✅ GOOD

```typescript
class UserRepository {
  private readonly db: Database;
  private readonly cache: Cache;

  constructor(db: Database, cache: Cache) {
    this.db = db;
    this.cache = cache;
  }
}
```

---

### Use `readonly` on Class Properties

Mark class properties that should not change after construction as `readonly`. This enforces immutability at the type level and makes the intent clear.

❌ BAD

```typescript
class Config {
  private host: string;
  private port: number;

  constructor(host: string, port: number) {
    this.host = host;
    this.port = port;
  }
}
```

✅ GOOD

```typescript
class Config {
  private readonly host: string;
  private readonly port: number;

  constructor(host: string, port: number) {
    this.host = host;
    this.port = port;
  }
}
```

---

### Be Deliberate With Barrel Files (`index.ts`)

Barrel files that re-export everything from a directory (`export * from './...'`) seem convenient but cause real problems at scale: circular dependency risks, slower TypeScript language server, and harder tree-shaking. Use them deliberately and only at clear public API boundaries — not as a default for every folder.

❌ BAD

```typescript
// services/index.ts — re-exports everything just for convenience
export * from "./user-service";
export * from "./order-service";
export * from "./payment-service";
export * from "./email-service";
// ...every file in the directory
```

✅ GOOD

```typescript
// Only expose the intended public API of a module
// services/index.ts
export { UserService } from "./user-service";
export { OrderService } from "./order-service";
// Internal services are imported directly, not re-exported
```

---

### Avoid `namespace` — Use ES Modules

Do not use TypeScript's `namespace` keyword. It is a legacy pattern from before ES modules existed. Use standard `import`/`export` for code organization. Namespaces cause confusion, poor tree-shaking, and don't align with modern JavaScript.

❌ BAD

```typescript
namespace UserUtils {
  export function validate(user: User): boolean { /* ... */ }
  export function format(user: User): string { /* ... */ }
}

UserUtils.validate(user);
```

✅ GOOD

```typescript
// user-utils.ts
export function validateUser(user: User): boolean { /* ... */ }
export function formatUser(user: User): string { /* ... */ }

// consumer.ts
import { validateUser } from "./user-utils";
validateUser(user);
```
