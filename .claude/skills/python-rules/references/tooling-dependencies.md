# Tooling & Dependencies

Read this when managing dependencies, configuring linting/formatting, or adding output/logging.

---

### Use Modern Dependency Management with Lockfiles

Use a dependency manager that produces a lockfile for reproducible installs. Modern tools like `uv`, `poetry`, or `pdm` handle virtual environments automatically and consolidate project metadata into `pyproject.toml`. Avoid manual `venv` management with bare `requirements.txt` (no pinned versions) for anything beyond trivial scripts.

> **For agents:** Check what the project already uses (look for `uv.lock`, `poetry.lock`, `pdm.lock`, or `pyproject.toml` with tool-specific sections). Continue using the existing tool. If the project uses only a bare `requirements.txt` without pinned versions, suggest adopting a lockfile-based workflow — but do not migrate without user approval.

❌ BAD

```bash
python -m venv .venv
source .venv/bin/activate
pip install requests
pip freeze > requirements.txt  # fragile, no true lockfile
```

✅ GOOD

```bash
# Example with uv (similar workflow with poetry/pdm)
uv init
uv add requests
uv sync  # installs from lockfile, creates .venv automatically
```

---

### Use `ruff` for Linting and Formatting

Use [`ruff`](https://github.com/astral-sh/ruff) as the standard linter and formatter. It consolidates `flake8`, `isort`, `black`, and many other tools into a single, extremely fast tool. Configure it in `pyproject.toml`.

> **For agents:** Check if the project already uses a linter/formatter (look for `ruff.toml`, `[tool.ruff]`, `[tool.black]`, `.flake8`, etc.). Continue using the existing setup. For new projects or projects without linting, suggest `ruff`.

```toml
# pyproject.toml
[tool.ruff]
line-length = 100
target-version = "py311"

[tool.ruff.lint]
select = ["E", "F", "I", "UP", "B", "SIM"]
```

---

### Use `logging` Over `print` for Application Code

Use the `logging` module instead of `print()` for any code beyond quick scripts or debugging. Logging provides severity levels, timestamps, configurable output, and can be silenced or redirected without code changes.

❌ BAD

```python
def process_order(order_id: int) -> None:
    print(f"Processing order {order_id}")
    # ...
    print(f"Order {order_id} completed")
```

✅ GOOD

```python
import logging

logger = logging.getLogger(__name__)

def process_order(order_id: int) -> None:
    logger.info("Processing order %d", order_id)
    # ...
    logger.info("Order %d completed", order_id)
```
