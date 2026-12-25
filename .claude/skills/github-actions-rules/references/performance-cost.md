# Performance & Cost

Read this when adding caching, structuring parallel or matrix jobs, setting timeouts, or choosing runners.

---

## Performance

### Use Caching Effectively

Cache dependencies to speed up workflows. Most setup actions have built-in caching support.

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 22
    cache: npm

- uses: actions/setup-python@v5
  with:
    python-version: '3.12'
    cache: pip
```

For custom caching:

```yaml
- uses: actions/cache@v4
  with:
    path: ~/.cache/custom-tool
    key: custom-tool-${{ runner.os }}-${{ hashFiles('**/lockfile') }}
    restore-keys: |
      custom-tool-${{ runner.os }}-
```

---

### Run Independent Jobs in Parallel

Structure jobs to run in parallel when they don't depend on each other. Use `needs` only when a job genuinely requires output from another.

```yaml
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - run: npm run lint

  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - run: npm test

  integration-tests:
    runs-on: ubuntu-latest
    steps:
      - run: npm run test:integration

  # This job waits for all others
  deploy:
    needs: [lint, unit-tests, integration-tests]
    runs-on: ubuntu-latest
    steps:
      - run: ./deploy.sh
```

---

### Use Matrix Builds for Multiple Configurations

Test across multiple versions, operating systems, or configurations using matrix strategies.

```yaml
jobs:
  test:
    runs-on: ${{ matrix.os }}
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest, macos-latest]
        node-version: [18, 20, 22]
    steps:
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
      - run: npm test
```

Set `fail-fast: false` to continue running other matrix jobs even if one fails.

---

### Use Timeouts

Set explicit timeouts to prevent stuck jobs from consuming resources. The default timeout is 6 hours — most jobs should complete much faster.

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - run: npm run build
```

---

## Cost Optimization

### Choose Appropriate Runner Sizes

Use the smallest runner that meets your needs. Larger runners cost more per minute.

| Runner | Use case                                        |
|--------|-------------------------------------------------|
| `ubuntu-latest` | Default choice for most jobs                    |
| `ubuntu-latest-xl` | Memory-intensive builds, very large test suites |
| `windows-latest` | Windows-specific builds only                    |
| `macos-latest` | macOS/iOS builds only (most expensive)          |

Avoid macOS runners unless you specifically need them — they cost significantly more than Linux runners.

---

### Minimize Workflow Run Time

Reduce CI costs by optimizing workflow duration:

- Use caching aggressively for dependencies
- Run jobs in parallel when possible
- Use path filters to skip unnecessary runs
- Set appropriate timeouts to catch stuck jobs
- Cancel in-progress runs when new commits arrive
- Consider running expensive checks (E2E tests, security scans) only on main branch or release PRs
