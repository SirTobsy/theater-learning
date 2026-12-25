# Workflow Structure & Triggers

Read this when creating or naming workflows, jobs, or steps, or configuring trigger events and manual runs.

---

## Workflow Structure

### Use Descriptive Workflow and Job Names

Give workflows and jobs clear, descriptive names. The `name` field appears in the GitHub UI and PR checks — make it easy to understand what failed at a glance. Use `run-name` for dynamic, contextual names that appear in the workflow run list.

Consider using emojis in `run-name` to make workflow runs visually scannable.

❌ BAD

```yaml
name: CI

jobs:
  build:
    runs-on: ubuntu-latest
```

✅ GOOD

```yaml
name: Deploy API

run-name: 🚀 Deploy API to ${{ inputs.environment }}

jobs:
  unit-tests:
    name: Unit Tests
    runs-on: ubuntu-latest

  integration-tests:
    name: Integration Tests
    runs-on: ubuntu-latest
```

---

### Name Every Step

Give every step a descriptive `name`. This makes workflow logs easier to scan and failures easier to identify.

❌ BAD

```yaml
steps:
  - uses: actions/checkout@v4
  - run: npm ci
  - run: npm run build
  - run: npm test
```

✅ GOOD

```yaml
steps:
  - name: Checkout repository
    uses: actions/checkout@v4

  - name: Install dependencies
    run: npm ci

  - name: Build application
    run: npm run build

  - name: Run tests
    run: npm test
```

---

### Keep Workflows Focused

Create separate workflow files for distinct concerns rather than one monolithic workflow. This improves readability, allows independent triggers, and makes failures easier to diagnose.

```text
.github/workflows/
  ci.yml              # Build, lint, test on PR/push
  deploy.yml          # Deploy to environments
  release.yml         # Version tagging and releases
  security.yml        # Security scanning
  cleanup.yml         # Scheduled maintenance tasks
```

---

### Use Consistent File Naming

Name workflow files in kebab-case with a `.yml` extension. Use descriptive names that indicate the workflow's purpose.

❌ BAD

```text
.github/workflows/
  CI.yaml
  buildAndDeploy.yml
  test_workflow.yml
```

✅ GOOD

```text
.github/workflows/
  ci.yml
  deploy-production.yml
  security-scan.yml
```

---

## Triggers

### Be Explicit About Trigger Events

Specify exactly which events and branches should trigger workflows. Avoid overly broad triggers that run on every push to every branch.

❌ BAD

```yaml
on: push
```

✅ GOOD

```yaml
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
```

---

### Use Path Filters to Avoid Unnecessary Runs

Skip workflow runs when changes don't affect relevant files. This saves CI minutes and reduces noise.

```yaml
on:
  push:
    branches: [main]
    paths:
      - 'src/**'
      - 'tests/**'
      - 'package.json'
      - '.github/workflows/ci.yml'
  pull_request:
    paths:
      - 'src/**'
      - 'tests/**'
      - 'package.json'
```

---

### Cancel In-Progress Runs on New Commits

When a new commit is pushed to a PR, cancel any in-progress runs for the same PR. This avoids wasting resources on outdated commits.

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

For deployment workflows, you may want to avoid cancellation to prevent partial deployments:

```yaml
concurrency:
  group: deploy-${{ github.ref }}
  cancel-in-progress: false
```

---

## Manual Triggers

### Use Workflow Dispatch for Manual Runs

Use `workflow_dispatch` to allow manual triggering of workflows with configurable inputs.

```yaml
name: Deploy

on:
  workflow_dispatch:
    inputs:
      environment:
        description: Target environment
        required: true
        type: choice
        options:
          - staging
          - production
        default: staging
      skip-tests:
        description: Skip test suite
        type: boolean
        default: false

run-name: 🚀 Deploy to ${{ inputs.environment }}

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Run tests
        if: ${{ !inputs.skip-tests }}
        run: npm test

      - name: Deploy to ${{ inputs.environment }}
        run: ./deploy.sh ${{ inputs.environment }}
```

Input types available: `string`, `boolean`, `choice`, `environment`.
