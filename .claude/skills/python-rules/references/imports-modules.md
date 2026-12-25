# Imports & Modules

Read this when writing imports or editing `__init__.py` files.

---

### Avoid Star Imports

Never use `from module import *`. It pollutes the local namespace with unknown symbols, makes it impossible to trace where a name comes from, and can silently overwrite existing names.

❌ BAD

```python
from os.path import *
from myapp.utils import *

join("a", "b")  # Where does `join` come from?
```

✅ GOOD

```python
from pathlib import Path
from myapp.utils import format_date, slugify

Path("a") / "b"
```

---

### Prefer Absolute Imports Over Relative

Use absolute imports rather than relative ones. Absolute imports are unambiguous, easier to read, and work correctly regardless of how the module is executed.

> **Note:** Relative imports are acceptable for deeply nested packages where absolute paths become unwieldy, or when building redistributable libraries where the package name may change.

❌ BAD

```python
from ..models import User
from .utils import format_date
```

✅ GOOD

```python
from myapp.users.models import User
from myapp.users.utils import format_date
```

---

### Be Intentional About `__init__.py` Re-exports

Do not blindly turn `__init__.py` files into large re-export hubs. Importing heavily in `__init__.py` increases the risk of circular imports and can obscure where symbols are defined. Re-export only what forms a deliberate public API for the package.

❌ BAD

```python
# myapp/users/__init__.py — imports everything to flatten the namespace
from myapp.users.models import User, UserRole
from myapp.users.service import UserService
from myapp.users.utils import format_name, validate_email
from myapp.users.repository import UserRepository
```

✅ GOOD

```python
# myapp/users/__init__.py — empty or minimal
# Consumers import directly from the relevant module
from myapp.users.models import User
from myapp.users.service import UserService
```
