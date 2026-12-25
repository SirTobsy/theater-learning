# Testing

Read this when writing or reviewing tests, mocking, or creating test helpers.


### Write Tests That Explain Behavior

Tests should communicate what the system does and what matters about it. A good test reads like a specification of behavior.

❌ BAD

```text
test1
service works
handle_click works
```

✅ GOOD

```text
applies premium discount to eligible customers
rejects expired authentication tokens
returns an empty list when no orders match the filter
```

### Keep Tests Independent

Each test should set up its own state, run in isolation, and clean up appropriately. A test must not depend on execution order or shared mutable state left behind by other tests.

### Make Test Structure Easy to Read

Organize tests so setup, action, and assertions are easy to distinguish. Many teams use Arrange-Act-Assert; that is a good default when it improves clarity, but exact formatting may vary by language and framework.

### Prefer Testing Behavior Over Implementation Details

Tests should usually assert:

- outputs
- observable side effects
- public contracts
- state changes that matter to consumers

Avoid coupling tests tightly to internal implementation details unless that detail is itself the contract.

### Reuse Test Helpers When They Improve Readability

Factories, builders, fixtures, and helpers are useful when they reduce boilerplate and keep tests focused on what matters.

Do not hide essential meaning behind overly magical test setup. Inline setup is often better when the data is simple and the details matter.

### Mock at Real Boundaries, Not Everywhere

Mock or fake true external boundaries when needed:

- databases
- network services
- file systems
- clocks
- queues
- third-party APIs

Do not mock internal collaborators so aggressively that tests become snapshots of implementation. Prefer behavior-focused tests and use real implementations or lightweight fakes when practical.

### Test the Risky and Important Paths First

Prioritize tests for:

- business-critical behavior
- security boundaries
- error paths
- edge cases
- regressions
- data transformations
- integrations that frequently break

Not every line needs the same level of test investment.

