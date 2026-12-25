# Code Hygiene

Read this when cleaning up code, adding flags or extension points, choosing language features, or changing behavior.


### Remove Dead Code

Delete:

- commented-out code
- unused imports
- unreachable branches
- abandoned feature flags
- leftover debug statements
- unused parameters that no longer communicate intent

Version control preserves history. The codebase should reflect the current system, not old ideas kept “just in case.”

### Do Not Build for Hypothetical Future Requirements

Avoid speculative hooks, extension points, flags, parameters, and abstractions unless there is a real and current need.

YAGNI applies across languages and architectures:

- do not add complexity for imagined future use
- do not generalize a one-case solution too early
- do not add public API surface without a concrete consumer

### Do not create private methods that are only used once

- Only create private methods, if they are used in multiple places. 
- If a private method is only used once, consider inlining it to reduce unnecessary indirection and improve code clarity.
- If a private method is big or contains logic that is not within the purpose of the current service, consider breaking 
it into another service class or module to improve code organization and maintainability.
- As also declared in [function modules](./functions-modules.md), extract functions When the Name Adds Meaning. We don't need multiple 
private methods that make the logic harder to follow 

### Prefer Modern, Stable Language Features Supported by the Project

Use language features, standard library capabilities, and framework features that are:

- stable
- supported by the project
- understood by the team
- beneficial for clarity, correctness, or safety

Do not use newer constructs just because they are newer. Prefer what is readable and maintainable in the project context.

### Keep Behavior Changes Explicit

Changes to public APIs, data formats, persistence behavior, security behavior, error behavior, or user-visible workflows must be intentional and visible in the change.

Do not let refactoring silently alter contracts or behavior.