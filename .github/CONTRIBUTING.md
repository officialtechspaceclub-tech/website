# Contributing to TechSpace

TechSpace contributors work on assigned issues in short-lived branches. Check existing work before starting and link every PR to its issue. Follow the [maintainer merge policy](PULL_REQUEST_GUIDELINES.md#review-the-change).

## Assign the work first

1. Search open issues and PRs for the same task. If another contributor is working in the same component, coordinate with them before changing shared code.
2. [Open an issue](https://github.com/officialtechspaceclub-tech/website/issues/new/choose) using Bug report, Feature request, UI or UX improvement, Documentation or content update, or General task. Include testable acceptance criteria where requested.
3. A maintainer triages the issue, sets type, department, and priority labels, and moves approved work to `status: approved`. A maintainer or department lead assigns the contributor and confirms the scope.
4. Confirm the assignment in the issue before starting. Move it to `status: in-progress` through a maintainer if you cannot edit labels. Flag blockers in the issue and ask to move it to `status: blocked`.

Opening an issue alone does not authorise implementation. If the scope or affected files grow, discuss the change on the issue before continuing.

## Get the repository and create a branch

Contributors with repository write access can clone TechSpace directly.

```shell
git clone https://github.com/officialtechspaceclub-tech/website.git
cd website
git switch main
git pull --ff-only origin main
git switch -c feature/24-team-member-cards
```

If you work from a fork, clone it and add the organisation repository as `upstream`.

```shell
git clone https://github.com/YOUR_USERNAME/website.git
cd website
git remote add upstream https://github.com/officialtechspaceclub-tech/website.git
git fetch upstream
git switch -c feature/24-team-member-cards upstream/main
```

Use one branch per assigned issue. Replace the example number and description with your issue number and a short lowercase, hyphenated description.

| Change | Branch format | Example |
| --- | --- | --- |
| Feature | `feature/<issue>-<description>` | `feature/24-team-member-cards` |
| Fix | `fix/<issue>-<description>` | `fix/31-navbar-responsive` |
| Design | `design/<issue>-<description>` | `design/42-team-section-redesign` |
| Documentation | `docs/<issue>-<description>` | `docs/18-contribution-guide` |
| Refactor | `refactor/<issue>-<description>` | `refactor/53-team-data` |
| Maintenance | `chore/<issue>-<description>` | `chore/60-update-ci` |

## Make and test the change

- Open [the README](../README.md) for local setup. Use the versions from `package.json` and commit `pnpm-lock.yaml` alongside intentional dependency changes.
- Keep commits small and limited to the issue. Stage specific files and use Conventional Commit subjects such as `feat: add team member cards`, `fix: resolve mobile navbar overflow`, `docs: update contribution guidelines`, `style: refine team section spacing`, `refactor: restructure project components`, and `chore: update dependencies`.
- Coordinate first in the issue when touching `package.json`, `pnpm-lock.yaml`, `src/styles.css`, shared components or layouts, route files under `src/app/`, or global configuration. List the intended files, check related PRs, and agree with the other assignee or lead on who will edit each file and in what order.
- Add before-and-after screenshots for visible changes. Test affected routes and relevant viewport sizes.

If your branch is in the organisation repository, sync it, run checks, and push it before opening a PR.

```shell
git fetch origin
git rebase origin/main
pnpm install --frozen-lockfile
pnpm lint
pnpm build
pnpm typecheck
git push -u origin feature/24-team-member-cards
```

For a fork, fetch and rebase on `upstream/main`, then push to `origin`. During a conflict, inspect `git status`, resolve and stage the affected files, then run `git rebase --continue`. Use `git rebase --abort` if you need to return to the previous state. For a shared branch, merge the latest `main` into the branch instead of rewriting its history. On a previously published personal branch, use `--force-with-lease` only after confirming no one else has pushed to or based work on it.

## Open and update the PR

1. Open a PR against `main`. Complete the template and enter `Closes #24` in the body with the actual issue number.
2. Use a draft if work or validation is still in progress. Mark it ready when the diff is ready to review, request a maintainer review, and ask the triager to move the issue to `status: review`.
3. Address requested changes on the same branch. Reply to review comments with what changed, ask the reviewer to verify the resolution, and request fresh approval after the final push.
4. A contributor with merge permissions checks the approval, conversations, and CI before merging. The closing keyword closes the issue on merge. A maintainer moves its status to `status: completed`.

GitHub protects `main` with one eligible approval from someone other than the author and a passing **Quality checks** run from GitHub Actions. Force pushes to `main` are blocked. Requesting fresh review after the final push and following the maintainer merge policy are part of the team’s review process. [Active main ruleset](https://github.com/officialtechspaceclub-tech/website/rules/31093964)

## Rules for contributors

- Work only on an assigned issue and its dedicated branch.
- Keep `main` free of direct commits and pushes.
- Keep every PR linked to the assigned issue.
- Ask an authorised maintainer other than the author to approve. Follow the [merge policy](PULL_REQUEST_GUIDELINES.md#review-the-change) if you have merge permissions.
- Coordinate overlapping edits before touching shared files. Keep secrets and private environment files out of commits and screenshots.

See the [pull request guidelines](PULL_REQUEST_GUIDELINES.md) for the reviewer checklist and GitHub enforcement setup.
