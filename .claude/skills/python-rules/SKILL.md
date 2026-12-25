---
name: python-rules
description: Python-specific coding rules and conventions. Use when writing, editing, or reviewing Python (*.py) code, pyproject.toml, or Python tooling such as dependency management, linting, and logging. Complements the language-agnostic coding-rules skill.
---
<!-- updated: 2026-12-14 -->

# Python Rules

Language-specific rules and conventions for Python projects. They build on the general `coding-rules` skill. Where the two overlap, these give the Python-specific way to do it.

This file lists every rule by name with a one-line summary. The rationale and the ❌/✅ examples live in `references/`. **Before applying a rule you are unsure about, or when working in one of the areas below, read the matching reference file.**

Existing project conventions win: if the project already uses a tool or pattern, keep using it, and only suggest changes.

---

## Tooling & Dependencies

Read [references/tooling-dependencies.md](references/tooling-dependencies.md) when managing dependencies, configuring linting/formatting, or adding output/logging.

- **Use Modern Dependency Management with Lockfiles**: `uv`, `poetry`, or `pdm` with a lockfile and `pyproject.toml`. Keep the tool the project already uses and don't migrate without approval.
- **Use `ruff` for Linting and Formatting**: configured in `pyproject.toml`. Keep an existing linter setup and only suggest `ruff` for new projects.
- **Use `logging` Over `print` for Application Code**: module-level `logger = logging.getLogger(__name__)` with lazy `%` args.
- **Use `logging frameworks` over `logging` if available**: module-level `from loguru import logger` with a template string 
```py
version, feature = 3.14, "t-strings"
logger.debug(t"If you're using Python {version:f}, prefer {feature} of course!")
```

## Types & Data

Read [references/types-data.md](references/types-data.md) when annotating functions, modelling structured data, or defining constants and option sets.

- **Use Type Hints Everywhere**: annotate all parameters, return types, and class attributes.
- **Annotate Return Types Explicitly, Including `None`**: write `-> None`; never leave the return type implicit.
- **Use `dataclasses` for Structured Data**: `@dataclass` instead of plain `dict` for structured data.
- **Prefer `Enum` Over String or Integer Constants**: `Enum` / `StrEnum` (3.11+) for closed sets of values.
- **Use Abstract Collection Types for Input Parameters**: accept `Iterable`, `Sequence`, `Mapping` from `collections.abc` rather than `list` / `dict`.

## Idioms & Pitfalls

Read [references/idioms-pitfalls.md](references/idioms-pitfalls.md) when working with paths, strings, default arguments, class attributes, resources, or exceptions.

- **Prefer `pathlib.Path` Over `os.path`**: build paths with `Path` and `/`, not string joins.
- **Use f-strings for String Formatting**: not `%` or `.format()`. Logging calls are the exception and keep lazy `%` args.
- **Never Use Mutable Default Arguments**: default to `None` and create the list/dict/set inside the function.
- **Avoid Mutable Class Attributes**: use `field(default_factory=...)` or set them in `__init__`.
- **Use Context Managers for Resources**: `with` for files, connections, and locks.
- **Never Catch Bare `except`**: catch specific exception types; log and re-raise or handle intentionally.

## Imports & Modules

Read [references/imports-modules.md](references/imports-modules.md) when writing imports or editing `__init__.py` files.

- **Avoid Star Imports**: never `from module import *`; import names explicitly.
- **Prefer Absolute Imports Over Relative**: relative imports only for deeply nested packages or redistributable libraries.
- **Be Intentional About `__init__.py` Re-exports**: keep `__init__.py` minimal and only re-export a deliberate public API.
