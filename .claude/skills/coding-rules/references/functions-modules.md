# Functions, Methods & Modules

Read this when designing function signatures, control flow, side effects, or deciding whether to extract a helper.


### Validate Preconditions Early

Check invalid or exceptional conditions near the top of a function when doing so makes the main path easier to follow. Prefer control flow that makes failures explicit rather than silently falling through.

❌ BAD

```text
if order exists:
    if order is valid:
        if order has items:
            process order
        else:
            return "No items"
    else:
        return "Invalid order"
else:
    return "No order"
```

✅ GOOD

```text
if order is missing:
    return "No order"

if order is invalid:
    return "Invalid order"

if order has no items:
    return "No items"

process order
```

### Prefer Flatter Branching When It Improves Readability

Use early returns or equivalent patterns to reduce unnecessary nesting. However, choose the structure that makes mutually exclusive branches easiest to understand.

❌ BAD

```text
if premium:
    return 20%
else if returning:
    return 10%
else:
    return 0%
```

✅ GOOD

```text
if premium:
    return 20%

if returning:
    return 10%

return 0%
```

### Avoid Hidden Mutation of Inputs

Prefer not to mutate input parameters or shared state unless mutation is the explicit contract or the clearest efficient option. Hidden mutation should be treated as risky because it makes behavior harder to reason about.

❌ BAD

```text
function apply_discount(prices):
    modify prices in place
    return prices
```

✅ GOOD

```text
function apply_discount(prices):
    return new discounted collection
```

### Avoid Flag Parameters That Switch Behaviors

A boolean or mode parameter is often a sign that one function is doing more than one thing. Prefer separate operations or named options when they make call sites clearer.

❌ BAD

```text
get_users(include_inactive = true)
```

✅ GOOD

```text
get_active_users()
get_all_users()
```

Acceptable exception: a flag may be fine when its meaning is obvious, intrinsic to the operation, and does not create multiple conceptually different behaviors.

### Use Parameter Objects or Structured Inputs When They Improve Clarity

When a function has many parameters, several optional values, or values that are easy to mix up, group them into a named object or equivalent structure.

Do not introduce wrapper objects when a small explicit signature is clearer.

❌ BAD

```text
create_order(customer_id, product_id, quantity, discount, shipping_method, gift_wrap, note)
```

✅ GOOD

```text
create_order({
    customer_id,
    product_id,
    quantity,
    discount,
    shipping_method,
    gift_wrap,
    note
})
```

### Keep Side Effects Visible

If a function changes state, sends a request, writes to disk, emits an event, or performs other side effects, that should be apparent from its name, location, or surrounding context.

Avoid APIs that look like simple reads but also mutate state or trigger unrelated actions.

❌ BAD

```text
login(user)   # also clears sessions, revokes tokens, and tracks analytics
```

✅ GOOD

```text
clear_existing_session(user)
login(user)
track_login(user)
```

Or:

```text
authenticate_user_session(user)
```

when the broader behavior is intentional and clearly named.

### Prefer Separation Between Reading and Changing State

As a default, prefer operations that either:

- return information, or
- change state

Separating queries from commands improves readability (intent is clear at a glance) and testability (each operation can be verified independently). Avoid combining both when it hides important behavior or makes APIs harder to predict.

❌ BAD

```text
total = cart.add_item(item)   # changes state and returns derived business data
```

✅ GOOD

```text
cart.add_item(item)
total = cart.get_total()
```

This is a guideline, not a strict rule. Small exceptions are acceptable when the API remains obvious and the combined operation is the natural idiom.

### Extract Functions When the Name Adds Meaning

Extract helper functions when the extracted name improves comprehension, hides irrelevant detail, or enables reuse.

Do not split simple linear logic into many tiny helpers that force the reader to jump around without gaining clarity.

❌ BAD

```text
process():
    do_step_one()
    do_step_two()
    do_step_three()
```

when the helper names add no useful abstraction.

✅ GOOD

```text
process():
    validate order
    apply tax
    format label
```

or, if the steps are complex enough to deserve names:

```text
process():
    validate_order(order)
    apply_tax(order)
    assign_shipping_label(order)
```

