---
name: typescript-rules
description: Rules for TypeScript and Node.js code. Use when writing, editing, reviewing, or refactoring any .ts or .tsx file, including tests and config files, or when changing tsconfig.json.
---
<!-- updated: 2026-12-22 -->

# TypeScript Rules

Language-specific rules and conventions for TypeScript projects.

This file lists every rule by name with a one-line summary. The rationale and the ❌/✅ examples live in `references/`. **Before applying a rule you are unsure about, or when working in one of the areas below, read the matching reference file.**

---

## Type Safety

Read [references/type-safety.md](references/type-safety.md) when configuring the compiler, narrowing types, handling nullable or unknown values, or typing public functions.

- **Enable Strict Mode**: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`; never disable checks to silence errors. If strict mode is off in an existing project, don't enable it without user approval; if it is on, keep the current settings.
- **Avoid Type Assertions (`as`)**: narrow or use type guards; `as` only as a last resort when certainly safe.
- **Avoid Non-Null Assertions (`!`)**: handle `null` and `undefined` explicitly.
- **Prefer `unknown` Over `any`**: narrow or validate before use.
- **Explicit Return Types on Public Functions**: annotate all public and exported functions.
- **Use `satisfies` for Type-Safe Object Literals**: validates against a type while keeping the literal type.

## Type Modelling

Read [references/type-modelling.md](references/type-modelling.md) when defining object shapes, unions, mappings, string patterns, or array types.

- **`type` vs `interface`**: `interface` for object shapes; `type` for unions, intersections, mapped types, and aliases.
- **Discriminated Unions Over Optional Properties**: model mutually exclusive states so invalid ones can't be represented.
- **Prefer `Record<K, V>` Over Index Signatures**: especially with union key types.
- **Use Template Literal Types for String Patterns**: catch invalid strings at compile time.
- **Prefer Array Shorthand Syntax**: `Type[]`; `Array<Type>` only for complex generics.

## Classes & Modules

Read [references/classes-modules.md](references/classes-modules.md) when writing classes, or organizing modules, exports, and barrel files.

- **Declare Visibility Modifiers for Non-Public Members**: mark `private` / `protected`; explicit `public` is optional.
- **Initialize Class Properties at Construction**: no properties assigned later by other methods.
- **Use `readonly` on Class Properties**: for anything that doesn't change after construction.
- **Be Deliberate With Barrel Files (`index.ts`)**: only at clear public API boundaries, with named exports.
- **Avoid `namespace` — Use ES Modules**: organize code with `import` / `export`.

## Runtime & Node.js

Read [references/runtime-node.md](references/runtime-node.md) when declaring variables, defaulting values, calling async code, or using Node.js built-in modules.

- **`const` by Default**: `let` only when reassigning, never `var`.
- **Prefer `??` Over `||` for Default Values**: keeps `0`, `""`, and `false`.
- **Handle All Promises**: `await`, return, or explicitly `void` every promise.
- **Use the `node:` Protocol Prefix**: for all Node.js built-in imports.
- **Use `node:path` for File Paths**: never concatenate path strings.
- **Prefer Async File System APIs**: `node:fs/promises`; sync only in startup scripts or CLI tools.
