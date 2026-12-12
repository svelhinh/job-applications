## Job Applications

A lightweight job application tracker built with **React + TypeScript**.

Track applications (company, role, status), update status, delete entries, and filter the list. Data persists in your browser via **localStorage**.

> This is a personal portfolio project, built to showcase my front-end work.

**Live demo:** https://svelhinh.github.io/job-applications/

![Job Applications screenshot](docs/screenshots/app.png)

_The screenshot uses fictional sample data._

### Features

- **Add** applications with company, role, and status
- **Edit status** by clicking the status badge in the table
- **Delete** applications (with confirmation)
- **Filter** by status: Applied, Interview, Offer, Rejected
- **Persist data** with localStorage (with an in-memory fallback if storage is unavailable)

### Tech stack

- **React 19** + TypeScript
- **Vite**
- **Tailwind CSS**
- **Radix UI** primitives (Select, etc.)
- **react-hook-form** + **zod** for form validation
- **Vitest** + Testing Library for tests
- **ESLint** + **Prettier** for code quality
- **GitHub Actions** for automatic deployment to GitHub Pages

### Automated tests

Component and integration tests (Vitest + Testing Library, jsdom) cover rendering, adding an application, and filtering by status. Lint, tests, and build run in CI before each deployment.

### Getting started

Prerequisites: **Node.js** (LTS recommended) and **npm**.

1. Install dependencies

```bash
npm install
```

2. Run the dev server

```bash
npm run dev
```

3. Open the app

Vite will print the local URL (usually `http://localhost:5173`).

### Scripts

- **`npm run dev`**: start development server
- **`npm run build`**: type-check and build for production
- **`npm run preview`**: preview the production build locally
- **`npm run lint`**: run ESLint
- **`npm run test`**: run tests (watch mode)
- **`npm run coverage`**: run tests with coverage

### Data model & persistence

Each application is stored as:

- **`id`** (UUID)
- **`company`**
- **`role`**
- **`status`** (`applied` | `interview` | `offer` | `rejected`)

Applications are saved under the localStorage key **`applications`**.

### Customizing statuses

Edit `src/globals.ts` to change the available statuses and their badge colors.
