# CI/CD Template

A Next.js application template with CI/CD pipelines configured for GitHub Actions.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Linting**: [ESLint](https://eslint.org/)
- **Testing**: [Jest](https://jestjs.io/) with [React Testing Library](https://testing-library.com/react)

## Getting Started

### Prerequisites

- Node.js 20.x (see `.nvmrc`)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/ci-cd.git
   cd ci-cd
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment example file:
   ```bash
   cp .env.example .env.local
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command               | Description                              |
| --------------------- | ---------------------------------------- |
| `npm run dev`         | Start development server with Turbopack |
| `npm run build`       | Build for production                     |
| `npm run start`       | Start production server                  |
| `npm run lint`        | Run ESLint                               |
| `npm test`            | Run tests                                |
| `npm run test:watch`  | Run tests in watch mode                  |
| `npm run test:coverage` | Run tests with coverage report         |


## CI/CD Pipelines

This project includes the following GitHub Actions workflows:

### Tests (`run-tests.yml`)

Runs on pushes to `main`/`develop` and all pull requests:

- **Lint**: Runs ESLint to check code quality
- **Type Check**: Validates TypeScript types
- **Test**: Runs Jest tests with coverage
- **Build**: Builds the application and uploads artifacts

### Lighthouse (`lighthouse-report.yaml`)

Performance audits for pull requests and main branch:

- Runs Lighthouse audits on mobile, desktop, and tablet viewports
- Generates detailed performance reports
- Posts results as PR comments
- Uploads reports as workflow artifacts
- Sends notifications via Discord webhook

### Release (`release.yml`)

Automated semantic versioning and releases:

- Triggered on merged PRs to `main` or manual dispatch
- Determines version bump based on PR labels:
  - `major` label → Major version bump (x.0.0)
  - `minor` label → Minor version bump (0.x.0)
  - Default → Patch version bump (0.0.x)
- Updates `package.json` version
- Creates and pushes Git tag
- Generates GitHub Release with changelog

### Dependabot (`dependabot.yml`)

Automated dependency updates:

- Weekly npm dependency checks (Monday 09:00 CET)
- Weekly GitHub Actions updates
- Grouped updates for related packages

## Project Structure

```
├── .github/
│   ├── workflows/
│   │   ├── lighthouse-report.yaml  # Lighthouse performance audits
│   │   ├── release.yml             # Automated releases & versioning
│   │   └── run-tests.yml           # CI pipeline (lint, type-check, test, build)
│   └── dependabot.yml              # Dependency updates
├── public/                          # Static files
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src/
│   ├── __tests__/                   # Test files
│   │   ├── page.test.tsx            # Component tests
│   │   └── utils.test.ts            # Unit tests
│   ├── app/                         # Next.js App Router
│   │   ├── favicon.ico              # Site favicon
│   │   ├── globals.css              # Global styles
│   │   ├── layout.tsx               # Root layout
│   │   └── page.tsx                 # Home page
│   └── lib/                         # Utility functions
│       └── utils.ts                 # Common utilities
├── .editorconfig                    # Editor configuration
├── .env.example                     # Environment template
├── .gitattributes                   # Git attributes
├── .gitignore                       # Git ignore rules
├── .nvmrc                           # Node.js version
├── eslint.config.mjs                # ESLint configuration
├── jest.config.ts                   # Jest configuration
├── jest.setup.ts                    # Jest setup with mocks
├── next.config.ts                   # Next.js configuration
├── package.json                     # Dependencies & scripts
├── postcss.config.mjs               # PostCSS configuration
└── tsconfig.json                    # TypeScript configuration
```

## Contributing

1. Create a feature branch from `develop`
2. Make your changes
3. Submit a Pull Request
4. Add appropriate labels (`major`, `minor`, or leave for `patch`)
5. Once merged to `main`, a release will be created automatically

## License

MIT
