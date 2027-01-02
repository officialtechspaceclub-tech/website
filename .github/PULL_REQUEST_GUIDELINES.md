# Pull request review and merge guidelines

## Review the change

| Role | Responsibility |
| --- | --- |
| Contributor | Confirm the assignment, implement the issue, provide test evidence, and address review feedback. |
| Department lead | Help triage and assign issues, coordinate shared work, and provide subject-matter feedback. |
| Authorised maintainer | Review the diff, give formal approval, and merge eligible PRs under the merge policy. |
| Repository administrator | Manage the approved maintainer team, branch rules, and required checks. |

Review PRs marked ready. Use draft PRs for early feedback. Verify the linked issue, acceptance criteria, scope, and likely effects on other contributors. Review readability, functionality, accessibility, security, compatibility, and test evidence. Check that shared-file changes were coordinated. Request changes where evidence is missing or behaviour is incorrect.

Before merging, the authorised maintainer must verify all of the following:

- At least one authorised maintainer other than the author approved the latest reviewable changes.
- Critical changes identified during triage have a second independent maintainer approval when required. Examples include access changes, dependency upgrades with wide impact, and repository or release controls.
- Required CI passed on the current PR revision, and all review conversations are resolved.
- Another maintainer is handling the merge if the PR was authored by a maintainer. As the named exception, `@harshwardhan1507` can merge their own PR after another authorised maintainer approves it and the required checks pass.

Use GitHub to merge into `main` after these checks. Confirm the linked issue closed and mark it `status: completed`.

## Administrator setup on GitHub

Repository files supply the workflow and review guidance. A repository administrator or a role with permission to edit repository rules must activate enforcement in GitHub.

1. Confirm a small, visible organisation team with write access to this repository and name the people authorised to approve and merge. Keep repository administration limited to the people who need it. Department leads can provide review feedback without being granted merge authority.
2. Land a reviewed `.github/CODEOWNERS` file with a catch-all entry owned by the confirmed maintainer team. Replace the example placeholder with the organisation team’s real slug. GitHub uses the file on the PR’s base branch when deciding who owns the changed files. [GitHub code owner requirements](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)

   ```text
   * @officialtechspaceclub-tech/<approved-team-slug>
   ```

3. Run the repository CI on a PR to `main`. Wait for the GitHub Actions job named **Quality checks** to complete successfully before selecting it as required. Use the check name shown by GitHub and select GitHub Actions as the expected source. [GitHub required check setup](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks)
4. In **Settings → Rules → Rulesets**, add two active branch rulesets targeting only `refs/heads/main`. Check existing repository and organisation rules first. Keep compatible rules and coordinate with the owner if they overlap.

   | Ruleset | Rules | Bypass |
   | --- | --- | --- |
   | Main review and checks | Require a PR, at least one approval, code owner review, dismissal of stale approvals, approval of the most recent reviewable push, resolved conversations, and **Quality checks** on the latest base. Block force pushes and deletions. | Empty |
   | Main merge access | Restrict updates. | Only the confirmed maintainer team, set to **For pull requests only**. |

   Keep the review requirements and restricted update rule separate. GitHub combines rulesets on the same branch, so the maintainer exception to the restricted update rule leaves the review and CI rules in effect. [GitHub ruleset layering](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) · [GitHub PR-only bypass](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)

5. Check the rules that apply to `main` and verify with approved test accounts that ordinary contributors cannot update or merge into it, maintainers cannot direct-push, and even authorised maintainers need the required reviews and checks. Keep GitHub auto-merge disabled for this repository so an authorised maintainer makes the final merge decision.

## Remaining policy checks

The branch rules cover independent approval, maintainer review, checks, conversations, force pushes, and restricted updates after configuration. Issue assignment, linked issues, shared-file coordination, and a second approval for selected critical changes remain reviewer responsibilities. The maintainer team follows the self-merge policy above. GitHub’s standard rules do not enforce that distinction among maintainers who can merge already-approved PRs.
