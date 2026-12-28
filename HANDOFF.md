# Set up the GymPioneer website project on this computer

**For the coder:** Open your coding agent on your own computer, attach this file, and say “Follow this handoff and tell me when I can start.” Have your own GitHub account ready. Have a browser available for the final preview.

**For the agent:** Perform the steps below. Target [GymPioneer/GymPioneer-site](https://github.com/GymPioneer/GymPioneer-site), owned by the GymPioneer organization. Use the machine's actual OS, shell, paths and signed-in account. If you run in a cloud sandbox, label its results and explain how to resume on the coder's computer. Give a short progress update when starting and whenever a blocker needs attention.

## 1. Connect to GitHub and identify access

Check Git first and install it if missing. Use the coder's existing GitHub CLI, Git credential manager or SSH setup. Help them complete sign-in privately in their browser when needed. Never ask for passwords, tokens or one-time codes in chat. Keep their existing account configuration intact.

With GitHub CLI, use `gh api user --jq .login` to identify the signed-in user and `gh repo view GymPioneer/GymPioneer-site --json nameWithOwner,viewerPermission,defaultBranchRef` to check the exact organization, repo, reported permission and default branch. Otherwise use equivalent authenticated GitHub tools. Report account identity as unverified if only anonymous read access can be confirmed. Verify Git itself can read main with `git ls-remote <repo-url> refs/heads/main`, substituting the actual HTTPS or SSH URL. GitHub app sign-in and terminal Git can use different accounts.

## 2. Find or create the local checkout

Look in the current workspace, the coder's real Documents folder (including redirected folders) and their usual source directories. Identify Git checkouts by their remotes, including SSH URLs, forks with an upstream remote and linked worktrees. Skip dependencies and generated directories. Use the matching active workspace if several copies exist; ask which to use if ambiguous.

If none exists, clone https://github.com/GymPioneer/GymPioneer-site.git into a new folder named `GymPioneer-site` under the user's actual Documents or chosen projects folder. Use a free sibling path if the name is occupied. If Documents is unavailable, use a user-writable projects folder. Report the actual absolute path.

Inspect `git status --short --branch`, remotes and current commit. Identify the remote pointing to the shared repo (usually origin, or upstream for a fork). Fetch its main. For a clean checkout with no Git operation in progress, switch to main when safe, creating a tracking main if needed. Check `git rev-list --left-right --count HEAD...<shared>/main`. With zero local-only commits, run `git merge --ff-only <shared>/main` and compare both commit IDs. Preserve unfinished work, active task branches, divergent commits and in-progress operations. If needed create a separate clean detached worktree at the fetched main in a new folder for validation. Report which path and revision the coder should open. Never discard changes to make a checkout match.

## 3. Prove commit, pull and push access

Record the checked-out branch and status. Confirm the effective Git author name and email are configured; avoid printing a private email. If missing, ask which identity to use and configure it only for this repo. Use this isolated probe, even if the original checkout has staged edits:

1. Add a temporary detached Git worktree in a new temporary directory at the fetched shared main. Run the following Git operations inside that worktree. Use `git pull --ff-only <shared> main` and verify HEAD matches the fetched commit.
2. Create an empty commit with `git commit --allow-empty -m "chore: verify contributor access"`. This exercises the coder's actual author, signing and hooks. Record its SHA.
3. Choose a unique branch such as `onboarding/access-<uuid>`. Push to the **shared repository** with `git push --force-with-lease=refs/heads/<probe>: <shared> HEAD:refs/heads/<probe>`. The empty expected value requires that the branch be new. Substitute the generated name and verified remote. Verify its remote SHA with `git ls-remote`.
4. Delete only that branch, guarded by its recorded SHA: `git push --force-with-lease=refs/heads/<probe>:<sha> <shared> :refs/heads/<probe>`. Confirm its remote ref is gone. Remove your clean temporary worktree with `git worktree remove <path>`. Report any cleanup failure and the exact remaining ref or path. Never push the probe to main. A successful feature-branch push verifies feature-branch access; main may have additional review rules.

If a step fails, mark its result and any dependent checks accurately. For denied writes, verify the terminal account, pending org invitation, SSO authorization if applicable and repo write access. A fork push proves access only to the fork. Continue independent local checks when shared access is blocked.

## 4. Install and verify the project

Read the checked-out README, AGENTS.md, package.json and lockfile. At this revision, use Node 24.15 or newer within 24.x and npm 11. Check Git, Node, npm and npx versions. On Windows use npm.cmd and npx.cmd if PowerShell blocks scripts. On macOS, Windows or Linux, reuse a compatible installation or install missing free tools with an existing version manager, trusted package manager or official installer. Configure the version for this project where possible. Request private sign-in or administrator approval when genuinely needed, then recheck versions.

Run `npm ci` at the project root for a clean install from the lockfile. It replaces node_modules: if the checkout has a running server or customized dependencies, use a clean worktree or coordinate restarting that server. On an unchanged repeat visit, reuse a previously verified install if `npm ls --depth=0` passes. Report install versus reuse. Diagnose the first failure before running dependent commands. Run `npm run check` and report formatting, lint, strict types, tests and website production build from actual output.

## 5. Try the website preview

Run `npm run dev` from the website root or reuse the preview for that exact checkout. Open the local URL printed by Vite. Verify the page loads, shows the GymPioneer wordmark and footer link, and fits a narrow browser window. Report the actual URL. If browser access is unavailable, distinguish a successful HTTP response from a visual check. If the port is busy use the URL Vite assigns. Leave a working preview available and explain that Ctrl+C stops it. Check final Git status.

## 6. Give the coder this report

Replace every placeholder with a finding. Use **passed**, **blocked** or **unverified**. Include the first actionable error, its impact, the smallest fix and the command to retry for every issue. Never report a planned action as completed.

- **Connection** — When authenticated repo access is confirmed, say “I am connected to github repo” followed by [GymPioneer/GymPioneer-site](https://github.com/GymPioneer/GymPioneer-site). Otherwise state which connection step is blocked or unverified and still provide the link.
- **Your checkout** — Give the absolute path as text and a clickable local folder link suitable for the current client. Include a shell-appropriate, quoted command to open that directory. State found or cloned, branch, tested commit, sync result and any pre-existing edits.
- **Git access** — Give the verified username and separate results for reading, pulling, creating a local commit, pushing to the shared branch used for verification, and probe cleanup.
- **Tools and checks** — State versions, installations or repairs, test and build results, and the browser preview URL and what rendered.
- **How this works** — Explain that the checkout is the coder's local copy. Pull brings teammates' changes down. A commit saves a local snapshot. Push shares a branch on GitHub. A pull request invites review before changes reach main.
- **Readiness** — If verified, say “Ready for local building and testing.” If sharing or device testing is blocked, qualify that statement precisely. If local setup failed, report the blocker instead.
- **Start vibe coding** — Tell the coder to open the linked project folder in their agent, describe one visible change, and say how to tell it worked. Offer this first prompt: “Create a task branch. Make the GymPioneer heading slightly smaller on narrow browser screens. Keep the rest of the screen as it is. Run the checks, show me the preview, and wait for me to try it before committing.” End after the report. The example prompt is for the coder's next session.
