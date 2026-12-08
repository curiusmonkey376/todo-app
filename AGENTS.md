# Project rules for every coding agent

## Workflow
- Work on a feature branch. Never commit to or push the default branch.
- Read the existing code first and follow its style.
- Keep changes limited to the task. No unrelated refactors.
- Add or update tests for every behavior change, and run them before finishing.
- Never weaken, skip or delete a test to make it pass.

## Safety
- Never print, log or commit secrets. Keep them in a git-ignored `.env`.
- Do not deploy, merge, force-push or delete data unless the user asked for it.

## Reporting
- Finish with what changed, how it was tested, and anything left undone.

## Project commands
- Install: nothing to install (no dependencies)
- Run: `npm start`, then open http://localhost:3000
- Test: `npm test`, then the TestSprite tests listed in `testsprite.conf` (each run spends credits)
