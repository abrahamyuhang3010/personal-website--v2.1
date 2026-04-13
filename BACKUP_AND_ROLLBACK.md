# Backup And Rollback

- Backup time: 2026-04-13 10:59:34 CST
- Baseline branch: `main`
- Backup branch: `backup/pre-micro-adjustment`
- Backup tag: `pre-micro-adjustment-v1`

## Roll Back To This Version

If you want to return to this baseline through the backup branch:

```bash
git checkout backup/pre-micro-adjustment
```

If you want to restore from the tag into a new working branch:

```bash
git checkout -b restore/pre-micro-adjustment-v1 pre-micro-adjustment-v1
```

## Switch Back To Current Main Line

If you temporarily checked out the backup branch or a restore branch and want to go back to the current working branch:

```bash
git checkout main
```

## Helpful Commands

Show the baseline commit:

```bash
git rev-list -n 1 pre-micro-adjustment-v1
```

See both rollback references:

```bash
git branch --list backup/pre-micro-adjustment
git tag --list pre-micro-adjustment-v1
```
