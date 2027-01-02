# Pull request review and merge guidelines

## Review the change

| Role | Responsibility |
| --- | --- |
| Contributor | Confirm the assignment, implement the issue, provide test evidence, and address review feedback. |
| Department lead | Help triage and assign issues, coordinate shared work, and provide subject-matter feedback. |
| Authorised maintainer | Review the diff, give formal approval, and help coordinate eligible merges. |
| Repository administrator | Manage the approved maintainer team, branch rules, and required checks. |

Review PRs marked ready. Use draft PRs for early feedback. Verify the linked issue, acceptance criteria, scope, and likely effects on other contributors. Review readability, functionality, accessibility, security, compatibility, and test evidence. Check that shared-file changes were coordinated. Request changes where evidence is missing or behaviour is incorrect.

Before merging, verify the following.

- At least one authorised maintainer other than the author approved the latest reviewable changes.
- Critical changes identified during triage have a second independent maintainer approval when required. Examples include access changes, dependency upgrades with wide impact, and repository or release controls.
- Required CI passed on the current PR revision, and all review conversations are resolved.

Anyone with existing merge permissions, including `@harshwardhan1507`, can merge their own PR once someone else approves it and CI passes. The merge still follows the team checklist above.

Use GitHub to merge into `main` after these checks. Confirm the linked issue closed and mark it `status: completed`.

## GitHub protection for main

The active **Main review and CI** ruleset targets only `refs/heads/main` and has an empty bypass list. GitHub requires a pull request with one eligible approval from someone other than the author and a passing **Quality checks** result from GitHub Actions. Force pushes are blocked. [Active main ruleset](https://github.com/officialtechspaceclub-tech/website/rules/31093964)

GitHub does not require approval of the latest push or dismiss stale approvals under this ruleset. The team still requests a fresh review after the final push. CODEOWNERS approval and the up-to-date branch requirement are disabled. The [ruleset JSON](rulesets/main-review-and-ci.json) is an importable copy of the active configuration.

## Remaining policy checks

Issue assignment, maintainer review, conversation resolution, and a second approval for selected critical changes are team responsibilities.
