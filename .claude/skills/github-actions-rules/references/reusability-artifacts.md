# Reusability, Deployment & Artifacts

Read this when sharing logic between workflows, writing deployment jobs, passing data between jobs, or improving failure output.

---

## Reusability

### Extract Reusable Workflows

When multiple workflows share logic, extract it into a reusable workflow.

```yaml
# .github/workflows/reusable-deploy.yml
name: Reusable Deploy

on:
  workflow_call:
    inputs:
      environment:
        required: true
        type: string
    secrets:
      deploy-key:
        required: true

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: ${{ inputs.environment }}
    steps:
      - run: ./deploy.sh
        env:
          DEPLOY_KEY: ${{ secrets.deploy-key }}
```

Call it from other workflows:

```yaml
jobs:
  deploy:
    uses: ./.github/workflows/reusable-deploy.yml
    with:
      environment: production
    secrets:
      deploy-key: ${{ secrets.DEPLOY_KEY }}
```

---

### Use Composite Actions for Repeated Steps

When the same steps appear in multiple jobs, extract them into a composite action.

```yaml
# .github/actions/setup-project/action.yml
name: Setup Project
description: Checkout and install dependencies

runs:
  using: composite
  steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: 22
        cache: npm
    - run: npm ci
      shell: bash
```

Use it in workflows:

```yaml
steps:
  - uses: ./.github/actions/setup-project
  - run: npm test
```

---

### Provide Useful Failure Output

When a step might fail, ensure the error message helps diagnose the problem.

```yaml
- name: Validate configuration
  run: |
    if ! ./validate-config.sh; then
      echo "::error::Configuration validation failed. Check config.yml for syntax errors."
      exit 1
    fi
```

---

## Environment and Deployment

### Use Environments for Deployments

Use GitHub Environments for deployment workflows. This enables protection rules, required reviewers, and deployment history.

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: production
      url: https://example.com
    steps:
      - run: ./deploy.sh
```

---

## Artifacts

### Use Artifacts to Share Data Between Jobs

Use artifacts when one job needs to consume output from another job — such as build outputs, test reports, or generated files. Artifacts persist after the workflow completes and can be downloaded from the GitHub UI.

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Build application
        run: npm run build

      - name: Upload build artifacts
        uses: actions/upload-artifact@v4
        with:
          name: build-output
          path: dist/
          retention-days: 7

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Download build artifacts
        uses: actions/download-artifact@v4
        with:
          name: build-output
          path: dist/

      - name: Deploy
        run: ./deploy.sh
```

Common use cases for artifacts:

- Passing build outputs to deployment jobs
- Storing test reports, coverage reports, or screenshots
- Sharing compiled binaries across matrix jobs
- Preserving logs or diagnostics for failed runs

Avoid artifacts for caching dependencies between workflow runs — use the cache action instead.
