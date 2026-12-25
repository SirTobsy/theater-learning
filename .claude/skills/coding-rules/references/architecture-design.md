# Architecture & Design

Read this when splitting responsibilities, adding modules or services, introducing abstractions or dependencies, or considering optimizations.


### Keep Responsibilities Focused

Functions, classes, modules, and services should have a clear responsibility. If something is doing too many unrelated things, split it along meaningful boundaries.

❌ BAD

```text
UserService:
- create user
- send welcome email
- generate reports
- resize images
```

✅ GOOD

```text
UserService
EmailService
ReportService
ImageService
```

### Keep Files and Modules Cohesive

Each file or module should have a narrow, understandable purpose. Do not bundle unrelated responsibilities together.

The exact unit of organization should follow the language, framework, and project conventions.

❌ BAD

```text
file: utils
- format dates
- parse user agents
- calculate taxes
- validate tokens
```

✅ GOOD

```text
file: date_formatting
file: tax_calculation
file: token_validation
```

### Avoid Duplication, But Avoid Bad Abstractions Too

Duplicate logic should usually be consolidated when the duplication represents the same rule or behavior.

However, do not force unrelated cases into a shared abstraction too early. Duplication is often cheaper than the wrong abstraction.

Use this decision rule:

- If multiple places express the same concept the same way, consider extracting it
- If similar-looking code is likely to evolve differently, keep it separate

❌ BAD

```text
one generic validation factory that handles every entity in the system
```

✅ GOOD

```text
order validation owned by order domain
user validation owned by user domain
```

### Prefer Composition Over Deep Inheritance

Prefer composing behavior through delegation, interfaces, traits, functions, or small collaborating units rather than relying on deep inheritance hierarchies.

Deep inheritance often creates fragile coupling and surprising behavior.

### Keep Public Surface Area Intentional

Expose only what is meant to be used from outside the module, package, or class. Every public member becomes an implicit contract that other code may depend on.

Prefer the smallest stable interface that still serves the use case.

### Avoid Hard Coupling to Concrete Dependencies

Do not hard-code external collaborators in ways that make code difficult to test, replace, or evolve.

Pass dependencies explicitly or compose them in ways that keep coupling manageable. Use dependency injection patterns when appropriate for the language and architecture; do not introduce unnecessary framework complexity.

❌ BAD

```text
OrderService creates its own database client and mailer internally
```

✅ GOOD

```text
OrderService receives database and mailer collaborators from composition code
```

### Measure Before Optimizing

Do not trade clarity for performance without evidence that performance matters in that path. Optimize deliberately, using profiling or real constraints where possible.

