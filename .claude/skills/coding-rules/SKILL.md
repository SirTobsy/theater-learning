---
name: coding-rules
description: When writing code, follow these general coding rules. They are language-agnostic and apply across programming languages, frameworks, architectures, and runtime environments unless a project defines a justified exception.
---
<!-- updated: 2026-12-10 -->

# Coding Rules

These are **general, language-agnostic coding rules**. They apply across programming languages, frameworks, architectures, and runtime environments unless a project defines a justified exception.

This file lists every rule by name with a one-line summary. The rationale and the ❌/✅ examples live in `references/`. **Before applying a rule you are unsure about, or when working in one of the areas below, read the matching reference file.**

Examples in the references are **illustrative only**. They show the **intent** of a rule, not a required syntax, naming style, file layout, or formatting convention. Project-level and language-level standards such as casing, indentation, folder structure, and framework idioms should be defined separately.

These rules are **heuristics, not laws**. They will sometimes pull in different directions:

- DRY encourages reuse; YAGNI encourages restraint
- KISS prefers straightforward code; composition may introduce indirection
- Fail-fast encourages early rejection; resilient systems may recover intentionally
- Local consistency may outweigh a generic best practice

When rules conflict, choose the option that makes the code **clearer, safer, and easier to maintain** in its real context. **Context wins over dogma.**

---

## Core Principles

- **Optimize for the Next Reader**: code is read far more than written; make intent easy to see.
- **Prefer Clarity Over Cleverness**: choose the simpler version over the compressed or overly abstract one.
- **Prefer Explicitness Over Hidden Behavior**: make inputs, outputs, side effects, assumptions, and failure modes visible.
- **Keep Changes Small and Intentional**: solve the problem at hand; no unrelated cleanup or speculative design.
- **Respect Local Conventions**: match the surrounding codebase unless there is a clear reason to improve it systematically.
- **Safety Beats Convenience**: never trade correctness, security, or maintainability for short-term speed.

---

## Naming & Readability

Read [references/naming-readability.md](references/naming-readability.md) when naming identifiers or files, writing comments, or introducing constants.

- **Use Names That Convey Intent**: descriptive names for variables, functions, classes, modules, files, and tests; avoid obscure abbreviations.
- **Comments Should Explain Why, Not Restate What**: comment non-obvious decisions and constraints, not what the code plainly does.
- **Avoid Magic Values**: give raw values with special meaning a name.

## Functions, Methods & Modules

Read [references/functions-modules.md](references/functions-modules.md) when designing function signatures, control flow, side effects, or deciding whether to extract a helper.

- **Validate Preconditions Early**: reject invalid conditions at the top so the main path stays clear.
- **Prefer Flatter Branching When It Improves Readability**: early returns over nested else chains, unless exclusive branches read better.
- **Avoid Hidden Mutation of Inputs**: don't mutate parameters or shared state unless that is the explicit contract.
- **Avoid Flag Parameters That Switch Behaviors**: prefer separate operations over boolean mode switches.
- **Use Parameter Objects or Structured Inputs When They Improve Clarity**: group many or easily mixed-up parameters; keep small signatures plain.
- **Keep Side Effects Visible**: name, location, or context should reveal state changes, I/O, and events.
- **Prefer Separation Between Reading and Changing State**: operations either return information or change state, not both.
- **Extract Functions When the Name Adds Meaning**: extract when the name clarifies or enables reuse, not into tiny pointless helpers.

## Types, Data & Contracts

Read [references/types-data-contracts.md](references/types-data-contracts.md) when modelling data, choosing types or enums, or deciding how to handle errors.

- **Make Data Shapes Explicit**: typed, schema-backed, or validated inputs and outputs rather than ambiguous structures.
- **Use Constrained Representations for Closed Sets**: enums, unions, or validated literals for fixed option sets.
- **Make Invalid States Harder to Represent**: model data so impossible combinations can't occur.
- **Do Not Ignore Errors Silently**: handle, wrap with context, retry intentionally, or propagate to a boundary; never swallow.

## Architecture & Design

Read [references/architecture-design.md](references/architecture-design.md) when splitting responsibilities, adding modules or services, introducing abstractions or dependencies, or considering optimizations.

- **Keep Responsibilities Focused**: one clear job per function, class, module, or service.
- **Keep Files and Modules Cohesive**: narrow, understandable purpose per file; no `utils` grab-bags.
- **Avoid Duplication, But Avoid Bad Abstractions Too**: consolidate the same rule; keep look-alikes that will evolve apart separate.
- **Prefer Composition Over Deep Inheritance**: delegation and small collaborators over inheritance hierarchies.
- **Keep Public Surface Area Intentional**: expose only what must be used externally.
- **Avoid Hard Coupling to Concrete Dependencies**: pass collaborators in so code stays testable and replaceable.
- **Measure Before Optimizing**: no clarity-for-speed trades without evidence.

## Code Hygiene

Read [references/code-hygiene.md](references/code-hygiene.md) when cleaning up code, adding flags or extension points, choosing language features, or changing behavior.

- **Remove Dead Code**: delete commented-out code, unused imports, unreachable branches, stale flags, debug leftovers.
- **Do Not Build for Hypothetical Future Requirements**: no speculative hooks, parameters, or abstractions (YAGNI).
- **Prefer Modern, Stable Language Features Supported by the Project**: use what is stable, supported, and clearer, not merely newer.
- **Keep Behavior Changes Explicit**: API, data format, persistence, security, and error-behavior changes must be intentional and visible.

## Security

Read [references/security.md](references/security.md) when handling external input, escaping output, file uploads, authentication or authorization, secrets, logging, error messages, or dependencies.

- **Treat All External Input as Untrusted**: validate at system boundaries; reject invalid data early.
- **Use Context-Appropriate Escaping and Encoding**: parameterize SQL, escape HTML, avoid shell interpolation.
- **Validate File Uploads and Parsed Files**: check type, size, structure, and storage/parsing path; don't trust extensions.
- **Never Execute Untrusted Code or Commands**: no eval or unsanitized shell; use allow-lists or constrained parsers.
- **Use Established Security Mechanisms**: don't roll your own auth, crypto, hashing, or token handling.
- **Enforce Access Control Deliberately**: explicit authn/authz at trusted boundaries; no security by obscurity.
- **Never Store Secrets in Source Code**: use secret managers or environment-specific secret storage.
- **Do Not Log Sensitive Data**: no passwords, tokens, payment details, keys, or unnecessary personal data.
- **Do Not Leak Internal Errors to End Users**: safe external messages; full details only in internal logs.
- **Keep Dependencies Updated and Review Risk Regularly**: don't knowingly rely on avoidably vulnerable dependencies.

## Testing

Read [references/testing.md](references/testing.md) before writing or reviewing tests, mocking, or creating test helpers.

- **Write Tests That Explain Behavior**: test names and bodies read like a specification.
- **Keep Tests Independent**: own setup, isolated, no order dependence or shared mutable state.
- **Make Test Structure Easy to Read**: setup, action, and assertions clearly separated (e.g. Arrange-Act-Assert).
- **Prefer Testing Behavior Over Implementation Details**: assert outputs, observable effects, and public contracts.
- **Reuse Test Helpers When They Improve Readability**: factories and fixtures yes, magical setup no.
- **Mock at Real Boundaries, Not Everywhere**: fake databases, networks, clocks; use real internal collaborators.
- **Test the Risky and Important Paths First**: business-critical, security, error paths, edge cases, regressions.

---

## Rules for Coding Agents

These apply specifically to programmer agents, code assistants, and automated coding workflows.

- **Preserve Existing Project Conventions**: follow the codebase's style, architecture, naming, and testing patterns.
- **Prefer the Smallest Correct Change**: no unrelated refactors or broad stylistic rewrites.
- **Do Not Invent Requirements**: no speculative features, abstractions, configuration, or dependencies.
- **Keep Public Changes Explicit**: call out impact on APIs, configuration, behavior, data shape, security, or persistence.
- **Avoid Hidden Side Effects**: don't silently change logging, error behavior, configuration, performance, or external contracts.
- **Add or Update Tests When Behavior Changes**: unless the project doesn't test that area.
- **Leave the Code Easier to Understand**: a change should leave the local code clearer, safer, or at least no worse.
- **Escalate Ambiguity When Correctness Depends on It**: ask instead of guessing when interpretations differ materially.

## Final Decision Rule

If you are unsure how to apply these rules, use this order of preference:

1. Correctness
2. Security
3. Clarity
4. Consistency with the local codebase
5. Testability
6. Flexibility for future change
7. Brevity

Shorter code is not automatically better. More abstract code is not automatically better. The best code is the code that is correct, understandable, and maintainable in context.
