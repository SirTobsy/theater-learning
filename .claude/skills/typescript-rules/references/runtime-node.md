# Runtime & Node.js

Read this when declaring variables, defaulting values, calling async code, or using Node.js built-in modules.


### `const` by Default

Use `const` for all variable declarations. Only use `let` when reassignment is genuinely needed. Never use `var`.

❌ BAD

```typescript
var count = 0;
let user = getUser();
let items = [1, 2, 3];
```

✅ GOOD

```typescript
const user = getUser();
const items = [1, 2, 3];

let count = 0;
count += 1; // reassignment needed — let is correct here
```

---

### Prefer `??` Over `||` for Default Values

Use the nullish coalescing operator (`??`) instead of logical OR (`||`) when providing default values. `||` treats `0`, `""`, and `false` as falsy and replaces them — often incorrectly. `??` only replaces `null` and `undefined`.

❌ BAD

```typescript
function getPort(port: number | undefined): number {
  return port || 3000; // port 0 becomes 3000 — probably wrong
}

function getName(name: string | undefined): string {
  return name || "Anonymous"; // empty string becomes "Anonymous"
}
```

✅ GOOD

```typescript
function getPort(port: number | undefined): number {
  return port ?? 3000; // port 0 stays 0
}

function getName(name: string | undefined): string {
  return name ?? "Anonymous"; // empty string stays empty
}
```

---

### Handle All Promises

Never leave promises unhandled. Every `async` call must be `await`ed, returned, or explicitly voided. Floating promises cause silent failures — errors fire but nothing catches them.

❌ BAD

```typescript
function saveAndNotify(order: Order) {
  saveOrder(order); // floating promise — errors silently vanish
  sendNotification(order.userId); // same problem
}
```

✅ GOOD

```typescript
async function saveAndNotify(order: Order): Promise<void> {
  await saveOrder(order);
  await sendNotification(order.userId);
}
```

---

### Use the `node:` Protocol Prefix

Use the `node:` prefix when importing Node.js built-in modules. This makes it immediately clear that the import is a Node.js built-in and not an npm package, and avoids potential naming conflicts.

❌ BAD

```typescript
import fs from "fs";
import path from "path";
import { EventEmitter } from "events";
```

✅ GOOD

```typescript
import fs from "node:fs";
import path from "node:path";
import { EventEmitter } from "node:events";
```

---

### Use `node:path` for File Paths

Never construct file paths by concatenating strings. Always use `node:path` utilities. Path separators differ between operating systems and manual concatenation is error-prone.

❌ BAD

```typescript
const filePath = __dirname + "/config/" + filename;
```

✅ GOOD

```typescript
import path from "node:path";

const filePath = path.join(__dirname, "config", filename);
```

---

### Prefer Async File System APIs

Use the promise-based `node:fs/promises` API instead of synchronous alternatives. Sync APIs block the event loop and degrade performance under load. Only use sync variants in startup scripts or CLI tools where blocking is acceptable.

❌ BAD

```typescript
import fs from "node:fs";

const content = fs.readFileSync("config.json", "utf-8");
```

✅ GOOD

```typescript
import fs from "node:fs/promises";

const content = await fs.readFile("config.json", "utf-8");
```
