---
name: build-and-deploy
description: "Use when: Making code changes and need to build, test, then safely commit and push. Ensures build succeeds before git operations."
---

# Build & Deploy Workflow

## Overview
This skill implements a safe CI/CD workflow:
1. **Make Changes** → Code modifications
2. **Build** → Run `pnpm build` and verify success
3. **Commit & Push** → Only if build passes

## When to Use
- Making feature changes that need validation
- Fixing bugs with deployment safety
- Updating components with build verification
- Any work where build integrity is critical

## Workflow Steps

### 1. Code Changes
Make all necessary code modifications as requested.

### 2. Build Verification
After all edits are complete, run:
```bash
pnpm build
```

**Success**: Build completes without errors → Proceed to commit
**Failure**: Build has errors → Report errors, do not commit/push. Ask user to review.

### 3. Commit & Push (Build Success Only)
If build succeeds:
```bash
git add .
git commit -m "Descriptive commit message"
git push
```

If build fails:
- ❌ **STOP** — Do not commit or push
- Report the build errors to the user
- Request clarification on how to fix the issues
- Do not proceed until user approves next steps

## Implementation Notes

- **Always check build output** before running git commands
- **Commit message** should be descriptive and reference the changes made
- **No pushing on build failure** — this prevents broken code from reaching remote
- **Error handling** — Parse build errors and present them clearly to user

## Project Details

- **Framework**: Next.js 15.2.8 (App Router)
- **Package Manager**: pnpm
- **Build Command**: `pnpm build`
- **Working Directory**: `c:\Users\kinzi\Desktop\WYV\dtl`
