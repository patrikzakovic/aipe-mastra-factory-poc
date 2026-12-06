# Engineering Showcase

A deliberately simple React application used to demonstrate an AI-powered software delivery lifecycle: a GitHub issue is analyzed, planned, implemented, tested, reviewed, and delivered as a pull request for human approval.

## Technology

- React and TypeScript
- Vite
- Plain CSS
- Vitest and React Testing Library
- Playwright

## Local setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Quality checks

```bash
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The first three commands validate linting, unit/component behavior, TypeScript, and the production build. The Playwright command starts the production preview automatically and validates the primary user journey in Chromium.

## Application structure

```text
src/
  components/       Reusable card and modal components
  test/             Test environment setup
  App.tsx            Page composition and modal state
  App.test.tsx       Unit and component tests
  data.ts            Engineering capability data
  types.ts           Shared TypeScript interfaces
  styles.css         Responsive application styling
e2e/                 Playwright tests
```

## Accessibility

The details modal uses native dialog semantics through `role="dialog"` and `aria-modal`, moves focus to the close control, supports Escape, restores focus to the originating control, and prevents background scrolling while open.

## AI Factory demo

The repository uses GitHub Issues labeled `ai-factory` as its change-request backlog. The reusable **AI Software Delivery Pipeline** workflow creates inspectable analysis and delivery artifacts, works only on a dedicated `ai-factory/issue-N` branch, runs real validation commands, and leaves the resulting pull request open for human review.
