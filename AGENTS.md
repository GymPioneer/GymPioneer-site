# GymPioneer development guidelines

- Prioritize clean, simple, maintainable solutions and work incrementally.
- Follow the existing architecture. Justify significant architectural changes in the pull request.
- Keep TypeScript strict and avoid unnecessary dependencies.
- Implement only the requested functionality. Keep unrelated features and files outside the change.
- Preserve existing behavior unless the task explicitly changes it.
- Reuse existing components and logic where appropriate. Avoid duplicating logic.
- Maintain accessible semantics, keyboard behavior, and responsive layouts.
- Never expose secrets or credentials in code, logs, fixtures, or documentation.
- Run relevant checks before completing changes. Run `npm run check` for cross-cutting or release-ready changes.
- Keep documentation synchronized with the implementation.
- Use Conventional Commits and respect the repository's branch and review rules.
