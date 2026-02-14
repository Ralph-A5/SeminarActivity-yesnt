# Seminar Guestbook — Refactored

Small static guestbook demo refactored for clarity, modularity, and maintainability.

Features
- Clean separation: styles in `css/style.css`, JavaScript in `javascript/app.js`.
- Simple service separation following SOLID: `StorageService`, `ValidationService`, `RenderService`, and `AppController`.
- Preserved original source at `originals/index.original.html`.
- A lightweight browser-run test harness under `tests/test-harness.html`.

Quick start
1. Open `index.html` in a modern browser (double-click or serve with a static server).
2. Use the form to add guestbook entries — entries persist to `localStorage`.

Run the test harness
1. Open `tests/test-harness.html` in a browser.
2. The page will load the app and run smoke checks; results are appended to the page.

Project structure
- `index.html` — entry page (now links external assets).
- `originals/index.original.html` — archived original file (kept intact).
- `css/style.css` — extracted styles.
- `javascript/app.js` — application logic (services + controller in a single module-friendly file).
- `javascript/tests.js` — small on-page test harness used by `tests/test-harness.html`.
- `docs/REFRACTORING.md` — short explanation of the refactor and SOLID mapping.

Architecture notes (SOLID)
- Single Responsibility: each service has one responsibility (storage, validation, rendering, orchestration).
- Open/Closed: `StorageService` is implemented as an adapter; you can replace localStorage with a server API without changing `AppController`.
- Liskov Substitution & Interface Segregation: services expose focused, predictable methods.
- Dependency Inversion: the controller depends on abstracted services rather than raw global APIs.

Testing / Automation
- The included `javascript/tests.js` is a minimal browser-run harness (no test framework) intended for manual execution.
- For CI/headless runs consider refactoring validation to avoid `alert()` and adding a test runner (Playwright, Puppeteer, or Jest with JSDOM).

Extending the project
- Replace persistence: implement an object with `getEntries()` and `addEntry(entry)` and swap into the controller.
- Migrate to ES modules or TypeScript when code size and complexity grow.

Notes
- The original page has been archived at `originals/index.original.html` to preserve the initial implementation.

If you want, I can commit these changes to git and create a concise commit message.
