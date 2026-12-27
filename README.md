# GymPioneer

GymPioneer is in its foundation phase. This repository contains a responsive website shell and the tooling for developing and validating it.

## Local setup

Use Node.js 24 LTS and npm 11. If you use nvm, run `nvm use` from the repository root to select the Node version.

```sh
git clone https://github.com/GymPioneer/GymPioneer-site.git
cd GymPioneer-site
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). For a clean install using the committed lockfile, run `npm ci`.

## Commands

| Command                | Purpose                                                                  |
| ---------------------- | ------------------------------------------------------------------------ |
| `npm install`          | Install dependencies. Run `npm ci` to reproduce the lockfile exactly.    |
| `npm run dev`          | Start Vite's development server.                                         |
| `npm run build`        | Build the static website into `dist/`.                                   |
| `npm run preview`      | Serve the production build locally.                                      |
| `npm run lint`         | Check code with ESLint.                                                  |
| `npm run lint:fix`     | Apply available ESLint fixes.                                            |
| `npm run format`       | Format files with Prettier.                                              |
| `npm run format:check` | Verify formatting.                                                       |
| `npm run typecheck`    | Check strict TypeScript compilation without emitting files.              |
| `npm run test`         | Run the Vitest suite once.                                               |
| `npm run check`        | Run formatting, linting, type checking, tests, and the production build. |

## Stack and architecture

The site uses React, strict TypeScript, Vite, and Tailwind CSS. ESLint, Prettier, Vitest, and GitHub Actions validate changes.

- `src/main.tsx` mounts the app.
- `src/app/` composes the app shell and homepage.
- `src/components/layout/` contains the shared header, main layout, and footer.
- `src/pages/` contains page-level components.
- `src/styles/` contains global styles and design tokens.
- `tests/` contains the shell smoke test.
- `.github/` contains the CI workflow and contribution templates.

Keep the initial load small, use accessible semantic HTML and responsive CSS, and add dependencies and feature folders only when a change needs them. The shell uses system fonts and serves its assets locally.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch, commit, and review workflow. Follow the [code of conduct](CODE_OF_CONDUCT.md) and use the [security reporting instructions](SECURITY.md) for vulnerabilities.

## License

GymPioneer is licensed under the [MIT License](LICENSE).
