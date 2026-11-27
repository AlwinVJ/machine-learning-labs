# Machine Learning Learning Labs

A modern, responsive central meta-website and directory hub for discovering, exploring, and accessing Machine Learning and Data Science learning labs.

## Overview

Machine Learning Learning Labs serves as a portfolio and portal directing users to hands-on interactive labs covering regression, classification, clustering, ensemble learning, and more. Each lab card provides a direct link to dedicated, hosted interactive documentation and tutorials.

## Features

- **Interactive Directory**: Searchable catalog of Machine Learning labs with real-time title and description filtering.
- **Responsive Layout**: Designed for mobile, tablet, and desktop viewports using CSS Grid and Flexbox.
- **Theme Support**: Seamless Dark Mode and Light Mode switching with persistence in local storage and system theme detection.
- **Production-Ready Routing**: Client-side routing with TanStack Router, configured for GitHub Pages SPA compatibility.
- **Fast Build & Asset Pipeline**: Powered by Vite and Tailwind CSS v4 for optimized bundle sizes and fast page loads.

## Technologies Used

- **Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 8](https://vite.dev/)
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/) & React Testing Library
- **Linting & Formatting**: ESLint & Prettier

## Local Installation

Ensure you have [Node.js](https://nodejs.org/) (v20 or later, v22 recommended) and npm installed.

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start the local development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser. The server supports Hot Module Replacement (HMR).

## Available Scripts

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Compiles the TypeScript application and builds static production assets into `dist/`.
- `npm run preview`: Locally previews the production build in `dist/`.
- `npm run typecheck`: Runs the TypeScript compiler to verify types without emitting files.
- `npm run lint`: Runs ESLint across all source and test files.
- `npm run format`: Formats code using Prettier.
- `npm run test`: Runs unit and routing tests using Vitest.

## Production Build

To build the static site locally with standard root base path:

```bash
npm run build
```

To build with a specific base path (matching your repository name):

```bash
# Windows PowerShell
$env:VITE_BASE_PATH="/your-repo-name/"; npm run build

# Linux / macOS
VITE_BASE_PATH="/your-repo-name/" npm run build
```

The output will be generated in the `dist/` directory, ready to be served by any static web host.

## GitHub Pages Deployment

The repository includes an automated GitHub Actions deployment workflow at `.github/workflows/deploy.yml`.

### Deployment Architecture

- **Automatic Base Path**: The GitHub Actions workflow dynamically injects `VITE_BASE_PATH: /${{ github.event.repository.name }}/` during build time, so no manual code changes are required when naming or renaming your repository.
- **SPA Fallback**: A `public/404.html` redirect script is included to ensure direct navigation and page reloads work seamlessly under GitHub Pages without 404 errors.

### Setting Up GitHub Pages in Your Repository

After creating your GitHub repository and pushing the code:

1. Navigate to your repository on GitHub.
2. Go to **Settings** > **Pages** (under "Code and automation" in the left sidebar).
3. Under **Build and deployment**:
   - Change **Source** from _Deploy from a branch_ to **GitHub Actions**.
4. Push a commit to the `main` branch (or run the workflow manually via **Actions** > **Deploy to GitHub Pages** > **Run workflow**).
5. GitHub Actions will automatically install dependencies, build the production bundle, and publish your site.
6. The deployed website URL will appear in the GitHub Pages settings and in the GitHub Actions summary (typically `https://<username>.github.io/<repository-name>/`).
