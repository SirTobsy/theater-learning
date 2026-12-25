---
name: github-actions-rules
description: Rules and conventions for GitHub Actions. Use when creating, editing, or reviewing workflow files or composite actions under .github/ (*.yml, *.yaml), including triggers, permissions, secrets, caching, matrix builds, reusable workflows, artifacts, and deployments.
---
<!-- updated: 2026-12-14 -->

# GitHub Actions Rules

Rules and conventions for GitHub Actions workflows.

This file lists every rule by name with a one-line summary. The rationale and the examples live in `references/`. **Before applying a rule you are unsure about, or when working in one of the areas below, read the matching reference file.**

---

## Workflow Structure & Triggers

Read [references/workflow-structure.md](references/workflow-structure.md) when creating or naming workflows, jobs, or steps, or configuring trigger events and manual runs.

- **Use Descriptive Workflow and Job Names**: clear `name` values plus a contextual `run-name`. Emojis are allowed in `run-name`.
- **Name Every Step**: every step gets a descriptive `name`.
- **Keep Workflows Focused**: one workflow file per concern (ci, deploy, release, security, ...).
- **Use Consistent File Naming**: kebab-case, `.yml` extension, name describes the purpose.
- **Be Explicit About Trigger Events**: limit events and branches; never a bare `on: push`.
- **Use Path Filters to Avoid Unnecessary Runs**: skip runs when no relevant files changed.
- **Cancel In-Progress Runs on New Commits**: use a `concurrency` group with `cancel-in-progress`, but don't cancel deployments.
- **Use Workflow Dispatch for Manual Runs**: `workflow_dispatch` with typed inputs.

## Security

Read [references/security.md](references/security.md) when handling secrets, setting permissions, or referencing third-party actions.

- **Never Hardcode Secrets**: always use `${{ secrets.NAME }}`.
- **Use Minimal Permissions**: start from `permissions: {}` and add only what the workflow needs.
- **Pin Actions to Full Commit SHAs**: pin third-party actions to a SHA with a version comment. First-party `actions/*` may use major tags.

## Performance & Cost

Read [references/performance-cost.md](references/performance-cost.md) when adding caching, structuring parallel or matrix jobs, setting timeouts, or choosing runners.

- **Use Caching Effectively**: use the setup actions' built-in `cache` or `actions/cache` keyed on lockfile hashes.
- **Run Independent Jobs in Parallel**: use `needs` only for real dependencies.
- **Use Matrix Builds for Multiple Configurations**: a `strategy.matrix` with `fail-fast: false`.
- **Use Timeouts**: set an explicit `timeout-minutes` on jobs.
- **Choose Appropriate Runner Sizes**: smallest runner that works; avoid macOS unless needed.
- **Minimize Workflow Run Time**: cache, parallelize, filter paths, cancel stale runs, and keep expensive checks for main or release.

## Reusability, Deployment & Artifacts

Read [references/reusability-artifacts.md](references/reusability-artifacts.md) when sharing logic between workflows, writing deployment jobs, passing data between jobs, or improving failure output.

- **Extract Reusable Workflows**: `workflow_call` for logic shared across workflows.
- **Use Composite Actions for Repeated Steps**: put repeated step sequences in `.github/actions/*`.
- **Provide Useful Failure Output**: use `::error::` messages that explain what failed and where to look.
- **Use Environments for Deployments**: GitHub Environments for protection rules and deployment history.
- **Use Artifacts to Share Data Between Jobs**: upload/download artifacts with a retention period. Use the cache, not artifacts, for dependencies.
