# Idioms & Pitfalls

Read this when working with paths, strings, default arguments, class attributes, resources, or exceptions.

---

### Prefer `pathlib.Path` Over `os.path`

Use `pathlib.Path` for all file system operations. It is object-oriented, more readable, and cross-platform. Avoid string concatenation or `os.path` for constructing paths.

❌ BAD

```python
import os

config_path = os.path.join(os.path.dirname(__file__), "config", "settings.json")
```

✅ GOOD

```python
from pathlib import Path

config_path = Path(__file__).parent / "config" / "settings.json"
```

---

### Use f-strings for String Formatting

Prefer f-strings for string interpolation. They are the most readable and performant option. Avoid `%` formatting and `.format()`.

❌ BAD

```python
message = "Hello, %s! You have %d messages." % (name, count)
message = "Hello, {}! You have {} messages.".format(name, count)
```

✅ GOOD

```python
message = f"Hello, {name}! You have {count} messages."
```

---

### Never Use Mutable Default Arguments

Never use mutable objects (`list`, `dict`, `set`) as default argument values. Python evaluates default arguments once at function definition — mutations persist across calls, causing subtle bugs.

❌ BAD

```python
def add_item(item: str, items: list[str] = []) -> list[str]:
    items.append(item)
    return items
```

✅ GOOD

```python
def add_item(item: str, items: list[str] | None = None) -> list[str]:
    if items is None:
        items = []
    items.append(item)
    return items
```

---

### Avoid Mutable Class Attributes

Do not use mutable objects (`list`, `dict`, `set`) as class attributes. Like mutable default arguments, these are shared across all instances and cause subtle bugs.

❌ BAD

```python
class UserGroup:
    members: list[User] = []  # shared across ALL instances

    def add_member(self, user: User) -> None:
        self.members.append(user)  # mutates the class attribute
```

✅ GOOD

```python
from dataclasses import dataclass, field

@dataclass
class UserGroup:
    members: list[User] = field(default_factory=list)  # new list per instance

# Or with __init__:
class UserGroup:
    def __init__(self) -> None:
        self.members: list[User] = []
```

---

### Use Context Managers for Resources

Always use `with` statements to manage resources such as files, database connections, and locks. This guarantees cleanup even when exceptions occur.

❌ BAD

```python
f = open("data.csv", "r")
content = f.read()
f.close()
```

✅ GOOD

```python
with open("data.csv", "r") as f:
    content = f.read()
```

---

### Never Catch Bare `except`

Always specify the exception type when catching exceptions. A bare `except:` catches everything including `KeyboardInterrupt` and `SystemExit`, masking serious errors and making debugging extremely difficult.

❌ BAD

```python
try:
    response = fetch_data()
except:
    print("Something went wrong")
```

✅ GOOD

```python
try:
    response = fetch_data()
except httpx.HTTPStatusError as e:
    logger.error("Request failed: %s", e)
    raise
```
