# Security

Read this when handling secrets, setting permissions, or referencing third-party actions.

---

## Security

### Never Hardcode Secrets

Never put secrets, tokens, API keys, or credentials directly in workflow files. Use GitHub Secrets and reference them with `${{ secrets.NAME }}`.

❌ BAD

```yaml
env:
  API_KEY: sk-1234567890abcdef
```

✅ GOOD

```yaml
env:
  API_KEY: ${{ secrets.API_KEY }}
```

---

### Use Minimal Permissions

Set the minimum required permissions for each workflow. Start with `permissions: {}` (no permissions) and add only what's needed.

```yaml
permissions:
  contents: read
  pull-requests: write
```

For workflows that don't need any special permissions:

```yaml
permissions: {}
```

---

### Pin Actions to Full Commit SHAs

Pin third-party actions to a specific commit SHA rather than a tag. Tags can be moved or deleted, but commit SHAs are immutable.

❌ BAD

```yaml
- uses: actions/checkout@v4
- uses: actions/setup-node@latest
```

✅ GOOD

```yaml
- uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2
- uses: actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020 # v4.4.0
```

Use Dependabot or Renovate to keep pinned versions up to date.

Exception: First-party GitHub actions (`actions/*`) are generally safe to pin to major version tags.
