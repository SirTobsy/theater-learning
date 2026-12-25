# Type Safety

Read this when configuring the compiler, narrowing types, handling nullable or unknown values, or typing public functions.


### Enable Strict Mode

Enable `strict: true` in `tsconfig.json`. Additionally, enable `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` for maximum type safety. Never disable strict checks to silence compiler errors — fix the underlying issue instead.

> **For agents:** Check the project's existing `tsconfig.json`. If strict mode is already enabled, continue with the current settings. If strict mode is disabled, do not enable it without user approval — enabling strict mode in an existing codebase typically surfaces many type errors that require significant refactoring.

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  }
}
```

---

### Avoid Type Assertions (`as`)

Type assertions (`as`) bypass the type system and lie to the compiler. Use explicit type narrowing or type guards instead. Only use `as` as a last resort when you are certain the assertion is safe and have no other option.

❌ BAD

```typescript
const user = getUser() as AdminUser;
const input = event.target as HTMLInputElement;
```

✅ GOOD

```typescript
function isAdminUser(user: User): user is AdminUser {
  return "permissions" in user;
}

if (isAdminUser(user)) {
  // user is AdminUser here
}

if (event.target instanceof HTMLInputElement) {
  // event.target is HTMLInputElement here
}
```

---

### Avoid Non-Null Assertions (`!`)

The non-null assertion operator (`!`) tells the compiler a value is never `null` or `undefined` without actually verifying it. This causes runtime errors. Handle nullability explicitly.

❌ BAD

```typescript
const user = getUser()!;
const name = user.profile!.name!;
```

✅ GOOD

```typescript
const user = getUser();
if (!user) throw new Error("User not found");

const name = user.profile?.name ?? "Unknown";
```

---

### Prefer `unknown` Over `any`

`any` disables type checking entirely. Use `unknown` for values whose type is genuinely not known — it forces you to narrow the type before use, keeping type safety intact.

❌ BAD

```typescript
function parseResponse(response: any) {
  return response.data.items;
}
```

✅ GOOD

```typescript
function parseResponse(response: unknown): OrderItem[] {
  const parsed = parseResponseSchema.parse(response);
  return parsed.data.items;
}
```

---

### Explicit Return Types on Public Functions

Add explicit return types to all public and exported functions. This makes the API contract visible, prevents accidental type widening, and catches breaking changes early.

❌ BAD

```typescript
export function getActiveUsers() {
  return db.query("SELECT * FROM users WHERE active = true");
}

export function calculateTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price, 0);
}
```

✅ GOOD

```typescript
export function getActiveUsers(): Promise<User[]> {
  return db.query("SELECT * FROM users WHERE active = true");
}

export function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}
```

---

### Use `satisfies` for Type-Safe Object Literals

Use the `satisfies` operator (TypeScript 4.9+) to validate that an object matches a type while preserving its literal type. Unlike `as`, it catches errors at compile time. Unlike a type annotation, it keeps the narrowest possible type.

❌ BAD

```typescript
interface Config {
  env: "development" | "production";
  port: number;
}

// Type annotation loses literal type — env is now the union, not "development"
const config: Config = { env: "development", port: 3000 };

// Type assertion doesn't validate — typo goes unnoticed
const config = { env: "devlopment", port: 3000 } as Config;
```

✅ GOOD

```typescript
interface Config {
  env: "development" | "production";
  port: number;
}

// satisfies validates AND preserves literal type
const config = { env: "development", port: 3000 } satisfies Config;
// config.env is "development", not "development" | "production"
```
