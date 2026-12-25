# Naming & Readability

Read this when naming identifiers or files, writing comments, or introducing constants.


### Use Names That Convey Intent

Prefer clear, descriptive names for variables, functions, classes, modules, files, and tests. A good name reduces the need for explanation.

Avoid obscure or project-local abbreviations. Widely understood abbreviations or domain terms are acceptable when they improve clarity.

❌ BAD

```text
d = get()
x = calc(a, b)
file: helpers
```

✅ GOOD

```text
registration_date = get_registration_date()
order_total = calculate_order_total(subtotal, tax_rate)
file: order_calculation
```

---

### Comments Should Explain Why, Not Restate What

Prefer self-explanatory code for what the code does. Use comments to explain why a non-obvious decision exists, document important constraints, or link to relevant external context.

❌ BAD

```text
# Loop through users
for each user:
    # Check if active
    if active:
        # Add to result
        add to result
```

✅ GOOD

```text
# Include reactivated users because billing requires a full audit trail.
for each user:
    if user is active or reactivated:
        add to result
```

### Avoid Magic Values

Do not scatter raw values with special meaning throughout the code. Give them names when the meaning is not immediately obvious or when the value may need to change consistently.

❌ BAD

```text
if retry_count > 3
wait 30000
if role == "super_admin"
```

✅ GOOD

```text
MAX_RETRIES = 3
POLL_INTERVAL_MS = 30000
PRIVILEGED_ROLE = "super_admin"

if retry_count > MAX_RETRIES
wait POLL_INTERVAL_MS
if role == PRIVILEGED_ROLE
```

