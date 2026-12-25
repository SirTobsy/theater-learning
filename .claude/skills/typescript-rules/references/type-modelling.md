# Type Modelling

Read this when defining object shapes, unions, mappings, string patterns, or array types.


### `type` vs `interface`

Use `interface` for object shapes — they are extendable and produce clearer error messages. Use `type` for unions, intersections, mapped types, and aliases.

❌ BAD

```typescript
type User = {
  id: string;
  email: string;
};

interface Status = "active" | "inactive";
```

✅ GOOD

```typescript
interface User {
  id: string;
  email: string;
}

type Status = "active" | "inactive";
type AdminUser = User & { permissions: string[] };
```

---

### Discriminated Unions Over Optional Properties

When modeling state that has mutually exclusive shapes, use discriminated unions instead of a single interface with many optional properties. This makes invalid states unrepresentable.

❌ BAD

```typescript
interface AsyncState {
  loading?: boolean;
  data?: User[];
  error?: Error;
}
// Nothing prevents { loading: true, data: [], error: new Error() }
```

✅ GOOD

```typescript
type AsyncState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: User[] }
  | { status: "error"; error: Error };

// Each state has exactly the properties it needs
```

---

### Prefer `Record<K, V>` Over Index Signatures

Use `Record<K, V>` instead of index signature syntax for key-value mappings. It's more readable and works better with union key types.

❌ BAD

```typescript
interface UserRoles {
  [userId: string]: string[];
}

const statusLabels: { [key: string]: string } = {
  active: "Active",
  inactive: "Inactive",
};
```

✅ GOOD

```typescript
type UserRoles = Record<string, string[]>;

const statusLabels: Record<string, string> = {
  active: "Active",
  inactive: "Inactive",
};

// Even better with a union key type
type Status = "active" | "inactive";
const statusLabels: Record<Status, string> = {
  active: "Active",
  inactive: "Inactive",
};
```

---

### Use Template Literal Types for String Patterns

Use template literal types (TypeScript 4.1+) to enforce string patterns at the type level. This catches invalid strings at compile time rather than runtime.

❌ BAD

```typescript
function getRoute(method: string, path: string): string {
  return `${method} ${path}`;
}

getRoute("GETT", "/users"); // typo not caught
```

✅ GOOD

```typescript
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
type Route = `${HttpMethod} /${string}`;

function getRoute(route: Route): void { /* ... */ }

getRoute("GET /users");      // ✅ valid
getRoute("GETT /users");     // ❌ compile error
getRoute("GET users");       // ❌ compile error — missing leading slash
```

---

### Prefer Array Shorthand Syntax

Use `Type[]` over `Array<Type>` for simple arrays. It's shorter and more readable. Use `Array<Type>` when dealing with complex generics where the shorthand becomes awkward (e.g., `Array<[string, number]>` instead of `[string, number][]`).

> **Note:** This is a stylistic preference. Consistency within a codebase matters more than the specific choice.

❌ BAD

```typescript
function getUsers(): Array<User> { /* ... */ }
const ids: Array<string> = [];
```

✅ GOOD

```typescript
function getUsers(): User[] { /* ... */ }
const ids: string[] = [];
```
