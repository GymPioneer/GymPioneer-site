# GymPioneer web contributor guide

## Working with a coding agent

Work from a current task branch. Read the request, README, package scripts and affected files. Check git status before editing. Restate the requested outcome and how it will be tested. Ask about ambiguous product behavior before implementing it. Preserve other contributors’ changes.

The template has a small header, centered wordmark and footer source link. Keep this baseline until a contributor explicitly requests a feature. Use synthetic fixtures. Keep health data and credentials out of commits, logs and screenshots.

## Design and implementation

Use semantic HTML, responsive CSS, visible keyboard focus and a logical heading order. Keep layout components under src/components/layout and pages under src/pages. Check narrow and wide viewports.

## Optional agent skills

- Use `superpowers:brainstorming` for open design decisions. Agree on the user flow and acceptance criteria first.
- Use `engineering-suite-taste:frontend-ui-engineering` for interface changes. Apply the design principles within this platform’s native conventions and check the rendered result.
- Use `superpowers:systematic-debugging` for regressions. Reproduce the issue and verify the smallest fix.
- Use `superpowers:verification-before-completion` before handoff. Report commands, results and device coverage. These skills are optional; use the same practices manually when unavailable.

## Review and handoff

Run `npm run check` and try the changed interaction using the README workflow. Review the diff for scope, accessibility and licensing. Describe what changed and how another contributor can reproduce the result. Preserve AGPL-3.0-only and third-party notices. Publish only with explicit authorization.
