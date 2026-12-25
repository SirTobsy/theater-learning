# Types & Data

Read this when annotating functions, modelling structured data, or defining constants and option sets.

---

### Use Type Hints Everywhere

Annotate all function parameters, return types, and class attributes. Type hints make code self-documenting and enable static analysis tools (`mypy`, `pyright`) to catch errors before runtime.

❌ BAD

```python
def get_user(user_id):
    ...

def create_order(user, items):
    ...
```

✅ GOOD

```python
def get_user(user_id: int) -> User:
    ...

def create_order(user: User, items: list[Item]) -> Order:
    ...
```

---

### Annotate Return Types Explicitly, Including `None`

Annotate return types, even when a function returns `None`. Explicit `-> None` signals intent and helps type checkers catch missing return statements.

❌ BAD

```python
def save_user(user: User):  # implicit None return
    db.save(user)

def get_name(user: User):  # what does this return?
    return user.name
```

✅ GOOD

```python
def save_user(user: User) -> None:
    db.save(user)

def get_name(user: User) -> str:
    return user.name
```

---

### Use `dataclasses` for Structured Data

Avoid using plain `dict` for structured data. Use `@dataclass` for data containers — it enables type checking, auto-generates `__repr__`, `__eq__`, and provides clear contracts. For data requiring runtime validation (API payloads, config), consider validation libraries, but those are framework-specific choices.

❌ BAD

```python
def create_user(data: dict) -> dict:
    return {"id": data["id"], "name": data["name"]}
```

✅ GOOD

```python
from dataclasses import dataclass

@dataclass
class User:
    id: int
    name: str

def create_user(data: User) -> User:
    ...
```

---

### Prefer `Enum` Over String or Integer Constants

Use `Enum` (or `StrEnum` in Python 3.11+) instead of plain string or integer constants. Enums are type-safe, discoverable, and prevent typos in comparisons.

> **Note:** `StrEnum` requires Python 3.11+. For earlier versions, use `Enum` with explicit string values or `str, Enum` multiple inheritance.

❌ BAD

```python
STATUS_ACTIVE = "active"
STATUS_INACTIVE = "inactive"

def set_status(status: str) -> None:
    ...
```

✅ GOOD

```python
from enum import StrEnum

class UserStatus(StrEnum):
    ACTIVE = "active"
    INACTIVE = "inactive"

def set_status(status: UserStatus) -> None:
    ...
```

---

### Use Abstract Collection Types for Input Parameters

When accepting collections as function parameters, prefer abstract types from `collections.abc` (`Mapping`, `Sequence`, `Iterable`) over concrete types (`dict`, `list`). This makes functions more flexible — callers can pass any compatible type.

❌ BAD

```python
def process_items(items: list[Item]) -> None:  # only accepts list
    for item in items:
        ...

def get_config(settings: dict[str, str]) -> str:  # only accepts dict
    return settings.get("key", "default")
```

✅ GOOD

```python
from collections.abc import Iterable, Mapping

def process_items(items: Iterable[Item]) -> None:  # accepts list, tuple, generator, etc.
    for item in items:
        ...

def get_config(settings: Mapping[str, str]) -> str:  # accepts dict, MappingProxyType, etc.
    return settings.get("key", "default")
```
