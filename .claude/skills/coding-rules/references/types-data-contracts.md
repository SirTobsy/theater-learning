# Types, Data & Contracts

Read this when modelling data, choosing types or enums, or deciding how to handle errors.


### Make Data Shapes Explicit

Make inputs, outputs, and data structures as explicit as the language and project allow. Prefer stronger typing, schemas, interfaces, annotations, contracts, or validation over ambiguous structures.

❌ BAD

```text
function get_items(data):
    return something
```

✅ GOOD

```text
function get_items(list_of_ids) -> list_of_order_items
```

In dynamically typed languages, use schemas, validation, docstrings, or annotations where appropriate.

### Use Constrained Representations for Closed Sets

When a value must come from a fixed set of valid options, represent that constraint clearly using the best mechanism provided by the language or project: enums, union types, tagged values, constants, schemas, or validated literals.

❌ BAD

```text
apply_discount("premum")
```

✅ GOOD

```text
apply_discount(CustomerType.PREMIUM)
```

or another constrained equivalent.

### Make Invalid States Harder to Represent

Where practical, model data so impossible or invalid combinations are reduced by design rather than repeatedly checked after the fact.

Examples:

- separate validated input types from raw input
- use domain-specific value objects for structured identifiers
- avoid optional fields when the value is required by invariant

### Do Not Ignore Errors Silently

When an error occurs, either:

- handle it meaningfully,
- transform it with useful context,
- retry intentionally when appropriate, or
- propagate it to a boundary that will handle and log it appropriately

Do not silently swallow failures.

❌ BAD

```text
try:
    save_order(order)
catch:
    do nothing
```

✅ GOOD

```text
try:
    save_order(order)
catch error:
    raise OrderPersistenceError("Failed to save order", cause=error)
```

Avoid logging the same error repeatedly at multiple layers unless there is a clear operational need.

