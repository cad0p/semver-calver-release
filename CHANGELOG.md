# Changelog

All notable changes to this project will be documented in this file.

## [calver-released]

<!-- USER-EDITABLE SECTION START -->
<!-- Add your curated release notes here. -->
<!-- USER-EDITABLE SECTION END -->

### 🚀 Features

- Package-dir and tag-template, so one repository can release several packages (closes #174)

### 🐛 Bug Fixes

- *(release)* Keep the --include-path glob literal, so a package release works (closes #177)


## [1.2.7] - 2026-08-14

<!-- USER-EDITABLE SECTION START -->
npm-publish: base releases now also move the `next` dist-tag to the released version, so `pkg@next` never lags `latest` after a release (fixes #166).
<!-- USER-EDITABLE SECTION END -->

### 🐛 Bug Fixes

- *(npm-publish)* Keep next dist-tag current on base releases ([#169](https://github.com/cad0p/semver-calver-release/pull/169))


## [1.2.6] - 2026-08-14

<!-- USER-EDITABLE SECTION START -->
<!-- Add your curated release notes here. -->
<!-- USER-EDITABLE SECTION END -->

### 🐛 Bug Fixes

- *(release)* Pass CHANGELOG blob content via --input JSON (E2BIG/Argument list too long on large changelogs) ([#167](https://github.com/cad0p/semver-calver-release/pull/167))


## [1.2.5] - 2026-08-14

<!-- USER-EDITABLE SECTION START -->
GitHub release bodies for base releases now contain only the released version's section instead of the entire CHANGELOG.md:

- v1.2.4's release body previously carried ~12KB covering every historical release; v1.2.5 and later ship just the curated highlights plus the structured commit groups for that version.
- Missing or stale changelog sections fall back to per-release git-cliff notes with a workflow warning.
- Calver prereleases were already per-release; unchanged.
<!-- USER-EDITABLE SECTION END -->

### 🐛 Bug Fixes

- *(release)* Publish only the released version's section as release notes ([#164](https://github.com/cad0p/semver-calver-release/pull/164))


## [1.2.4] - 2026-08-13

<!-- USER-EDITABLE SECTION START -->
Fixed the Auto Release crash on release-branch pushes with changelog-only diffs: `Install git-cliff` now also runs when `skip_release` is true (mirroring the draft-PR step's gate), so a push after a calver tag on main no longer fails with `git-cliff: command not found` (fixes #161).
<!-- USER-EDITABLE SECTION END -->

### 🐛 Bug Fixes

- Install git-cliff on skip_release runs even when has_changes is false ([#162](https://github.com/cad0p/semver-calver-release/pull/162))


## [1.2.3] - 2026-08-10

<!-- USER-EDITABLE SECTION START -->
<!-- Add your curated release notes here. -->
<!-- USER-EDITABLE SECTION END -->

### 🐛 Bug Fixes

- Distinct validate job names + document branch protection ([#158](https://github.com/cad0p/semver-calver-release/pull/158))
- *(npm-publish)* Install pnpm before npm install (prepare scripts) ([#160](https://github.com/cad0p/semver-calver-release/pull/160))


## [1.2.2] - 2026-07-31

<!-- USER-EDITABLE SECTION START -->
Validation failures now teach the release process at the moment they bite:

- Rule violations in `validate-package-version` and `validate-release-pr` print a full remediation runbook — the rule and why, exact fix commands, release-flow steps — to the job log and the GitHub step summary.
- Runbooks live as markdown templates under each action's `errors/` directory with `{{PLACEHOLDER}}` substitution, so wording changes don't touch the action YAML.
- Changelog guidance routes user-facing notes into PR bodies: release curation aggregates merged PR bodies to draft the highlights section.
<!-- USER-EDITABLE SECTION END -->

### 🚀 Features

- *(validation)* Self-teaching failure runbooks in validate actions ([#156](https://github.com/cad0p/semver-calver-release/pull/156))


## [1.2.1] - 2026-06-11

<!-- USER-EDITABLE SECTION START -->
Tightens `validate-package-version` to also reject any `CHANGELOG.md` edits on non-`release/from-v*` branches, preventing premature release headings from contaminating `main` and corrupting the next draft release PR.
<!-- USER-EDITABLE SECTION END -->

### 🐛 Bug Fixes

- *(validate-package-version)* Block CHANGELOG.md edits on normal PRs ([#154](https://github.com/cad0p/semver-calver-release/pull/154))


## [1.2.0] - 2026-06-07

<!-- USER-EDITABLE SECTION START -->
Renaming release branch and PR name QoL improvements.
<!-- USER-EDITABLE SECTION END -->

### 🚀 Features

- Rename release branch from release/vX.Y.Z to release/from-vX.Y.Z ([#149](https://github.com/cad0p/semver-calver-release/pull/149))
- PR title is 'from vX.Y.Z (TBD)' until package.json is bumped ([#151](https://github.com/cad0p/semver-calver-release/pull/151))

### 🐛 Bug Fixes

- Discard stale user sections from finalized release headings ([#144](https://github.com/cad0p/semver-calver-release/pull/144))
- *(changelog)* Remove blank lines between bullets, reduce to one blank line between sections ([#152](https://github.com/cad0p/semver-calver-release/pull/152))

### 🚜 Refactor

- Remove redundant ready_for_review trigger, simplify workflow ([#141](https://github.com/cad0p/semver-calver-release/pull/141))


## [1.1.3]

<!-- USER-EDITABLE SECTION START -->
This release improves the draft changelog PR workflow, fixes several edge cases in changelog generation, and adds OIDC-based npm trusted publishing.

**Highlights:**
- Draft changelog PRs now accumulate commits cleanly on the branch tip without auto-rebase artifacts
- Fixed duplicate section bug when version strings contain regex characters
- Changelog generation properly ignores calver tags and uses `index()` for literal matching
- npm publishing uses OIDC trusted publishing (no explicit tokens required)
<!-- USER-EDITABLE SECTION END -->


### 🚀 Features

- Add PR links in changelog via cliff.toml postprocessor ([#102](https://github.com/cad0p/semver-calver-release/pull/102))

- Ship default cliff.toml with action, allow consumer override ([#104](https://github.com/cad0p/semver-calver-release/pull/104))

- Add validate-package-version action\n\nReplaces validate-version with clearer semantics:\n- On feature branches: blocks package.json version changes (must match main)\n- On release branches: validates version format only\n- Prevents accidental version bumps outside the release workflow ([#134](https://github.com/cad0p/semver-calver-release/pull/134))

- Calver releases are prereleases, floating tags only on base releases\n\n- Calver releases marked as --prerelease on GitHub (not --latest)\n- Base releases remain --latest stable releases\n- Floating tags (v1, v1.x) only update on base releases\n- Consumers pinning to @v1 always get stable base releases\n- README updated to document the new behavior ([#138](https://github.com/cad0p/semver-calver-release/pull/138))


### 🐛 Bug Fixes

- Use native git-cliff commit_preprocessors for PR links, remove sed post-processing ([#105](https://github.com/cad0p/semver-calver-release/pull/105))

- Move commit_preprocessors from [changelog] to [git] section ([#106](https://github.com/cad0p/semver-calver-release/pull/106))

- Use previous base release tag for changelog range ([#107](https://github.com/cad0p/semver-calver-release/pull/107))

- Use [unreleased] heading for draft PR, keep finalized sections below ([#109](https://github.com/cad0p/semver-calver-release/pull/109))

- Use [unreleased] heading for draft PR, keep finalized sections below ([#109](https://github.com/cad0p/semver-calver-release/pull/109)) ([#110](https://github.com/cad0p/semver-calver-release/pull/110))

- Validate CHANGELOG heading matches package.json version ([#111](https://github.com/cad0p/semver-calver-release/pull/111))

- Always update single draft section at top, never duplicate ([#112](https://github.com/cad0p/semver-calver-release/pull/112))

- Auto-manage draft heading, start fresh on base bump, remove heading validation ([#113](https://github.com/cad0p/semver-calver-release/pull/113))

- Run release action on release/* branches, skip tag/release there ([#114](https://github.com/cad0p/semver-calver-release/pull/114))

- Always update draft PR on release branches regardless of calver/base ([#115](https://github.com/cad0p/semver-calver-release/pull/115))

- Use previous base tag for changelog range ([#116](https://github.com/cad0p/semver-calver-release/pull/116))

- Compare against main package.json for heading decision ([#118](https://github.com/cad0p/semver-calver-release/pull/118))

- Validate against main package.json instead of branch name ([#119](https://github.com/cad0p/semver-calver-release/pull/119))

- Only skip draft sections when extracting old changelog body ([#121](https://github.com/cad0p/semver-calver-release/pull/121))

- Use main package.json for draft PR branch name ([#122](https://github.com/cad0p/semver-calver-release/pull/122))

- Preserve user-editable section on version bump, scope extraction to first section ([#126](https://github.com/cad0p/semver-calver-release/pull/126))

- Dateless draft headings, add date at release time\n\n- Draft headings no longer include dates (prevents duplicate sections)\n- Dates added to CHANGELOG.md in a commit before tagging base releases\n- Hardened sed pattern with first-match limit and whitespace tolerance\n- Added git identity config and no-op guard for date commit\n- Date commit pushed before tag to ensure tag includes dated CHANGELOG ([#127](https://github.com/cad0p/semver-calver-release/pull/127))

- Only skip first ## [ heading when extracting historical body from main ([#131](https://github.com/cad0p/semver-calver-release/pull/131))

- Keep all ## [ headings from main, only skip header lines ([#132](https://github.com/cad0p/semver-calver-release/pull/132))

- Skip bot commit when changelog is unchanged ([#136](https://github.com/cad0p/semver-calver-release/pull/136))


### 🚜 Refactor

- Use main package.json for changelog range start ([#120](https://github.com/cad0p/semver-calver-release/pull/120))

- Use origin/main as source of truth for changelog body ([#130](https://github.com/cad0p/semver-calver-release/pull/130))


### 📚 Documentation

- Update README for dateless drafts and origin/main source of truth ([#133](https://github.com/cad0p/semver-calver-release/pull/133))

- Add /examples folder with minimal and basic-npm-package workflow setups ([#135](https://github.com/cad0p/semver-calver-release/pull/135))

- Document Update branch workaround for missing validation checks ([#137](https://github.com/cad0p/semver-calver-release/pull/137))


### ⚙️ Miscellaneous Tasks

- Test calver release on main ([#125](https://github.com/cad0p/semver-calver-release/pull/125))


## [1.1.2] - 2026-04-30

<!-- USER-EDITABLE SECTION START -->
This release improves the draft changelog PR workflow, fixes several edge cases in changelog generation, and adds OIDC-based npm trusted publishing.

**Highlights:**
- Draft changelog PRs now accumulate commits cleanly on the branch tip without auto-rebase artifacts
- Fixed duplicate section bug when version strings contain regex characters
- Changelog generation properly ignores calver tags and uses `index()` for literal matching
- npm publishing uses OIDC trusted publishing (no explicit tokens required)
<!-- USER-EDITABLE SECTION END -->

### 🚀 Features

- Auto-rebase release branch on main when behind (#67)
- Conflict-aware auto-rebase for draft PR branches (#71)

### 🐛 Bug Fixes

- Remove harmful auto-rebase that silently overwrites main changes (#70)
- Use cliff.toml with tag_pattern to ignore calver tags in changelog generation (#76)
- Use JSON input for rebase ref update (boolean force) (#79)
- Use actual newlines in default user section, strip header from old body (#82)
- Fetch rebased commit so git show works locally (#85)
- Ensure OIDC trusted publishing by removing explicit auth tokens (#88)
- Remove auto-rebase, just accumulate on branch tip (#89)
- Use OIDC token for npm trusted publishing (#93)
- Use index() for literal string match in awk (regex chars in version) (#97)

## [1.1.0] - 2026-04-30

### 🚀 Features

- Auto-update floating v1 tag on release (#3)
- Add floating v1.0 tag for major.minor pinning (#6)
- Auto-manage CHANGELOG.md with conventional-changelog (#8)
- Use git-cliff with draft changelog PR (#14)

### 🐛 Bug Fixes

- Configure git identity for annotated tag (#4)
- Use lightweight tag instead of annotated tag (#5)
- Replace deprecated conventional-changelog-cli with shell script (#9)
- Tag triggering commit, remove redundant release title (#11)
- Use generate-notes, tag before changelog commit (#13)
- Git-cliff uses positional range, not --from/--to (#15)
- Graceful PR creation, add pull-requests: write permission (#16)
- Force checkout to handle untracked CHANGELOG.md (#17)
- Clearer error when GitHub blocks Actions from creating PRs (#20)
- Unified changelog on draft PR, always reset branch from main (#23)
- Use GitHub API for signed commits on draft PR branch (#24)
- Use JSON input for GitHub API tree/commit creation (#25)
- Use JSON input for PATCH ref update (boolean force) (#26)
- Draft PR, accumulate commits, preserve user-editable section (#27)
- Use heredoc for multiline string in YAML (#28)
- Escape newlines in default user section (#29)
- Conventional commit style for PR title and changelog commits (#32)
- Exclude floating tags from last_tag detection (#34)
- PR body newlines, shorter commit messages (#38)
- Use quoted string with actual newlines for PR body (#40)
- Use $'...' bash syntax for PR body newlines (#42)
- Use printf for PR body newlines (#44)
- Remove literal backslash escapes from PR body (#47)

### 📚 Documentation

- Clean up README with proper usage example (#7)
- Update README with git-cliff and draft PR workflow (#18)
- Retroactively fix v1.1.0 changelog heading (#59)
