---
description: "DTL International Next.js project workflow and guidelines"
---

# DTL International Build & Deploy Workflow

## Global Instruction

**After every code change, automatically execute the Build & Deploy workflow:**

1. ✅ Make all requested code modifications
2. ✅ Run `pnpm build` to verify the build succeeds
3. ✅ If build succeeds → Commit and push changes
4. ❌ If build fails → Stop, report errors, do not commit/push

This ensures code integrity and prevents broken code from reaching the repository.

## Build & Deploy Workflow

### Step 1: Code Changes
Make all necessary modifications according to the request.

### Step 2: Build Verification
Run:
```bash
pnpm build
```

**On Success** → Proceed to Step 3
**On Failure** → Report build errors, do not proceed. Request user assistance.

### Step 3: Commit & Push (Only on Build Success)
```bash
git add .
git commit -m "[descriptive message covering changes]"
git push
```

## Important Notes

- **Never commit/push on build failure** — This is enforced
- **Parse all build errors** — Present them clearly if failure occurs
- **Descriptive commit messages** — Reference what changed and why
- **Working directory** — `c:\Users\kinzi\Desktop\WYV\dtl`
- **Package manager** — pnpm

## When This Applies

✅ Feature additions  
✅ Bug fixes  
✅ Component updates  
✅ Configuration changes  
✅ Any code modifications  

## Exception

If a change is purely informational (documentation, comments) with no code logic changes, you may skip the build step if explicitly agreed by the user.
