# Practice app

[← Back to the main README](../README.md)

An offline-capable quiz app for the study notes, built with React, TypeScript and Vite. It is a static site with no backend.

## Run it locally

You need Node.js 20 or later. From the repository root:

```bash
make install
make dev
```

Vite prints the local address. The app is served under `/AWS-SAA-C03-Study-Notes/`, the same path as on GitHub Pages. Set `BASE_PATH` to serve it from another path.

To test the production build, including offline support:

```bash
make build
make preview
```

## Structure

| File | Responsibility |
| :--- | :--- |
| `src/App.tsx` | App state, routing between views, and the practice view |
| `src/Home.tsx` | Overview page |
| `src/catalog.ts` | Modules, exam domains, question total and repository links |
| `src/i18n.ts` | All interface text in English and Turkish |
| `src/export.ts` | PDF, Markdown, JSON and CSV export |
| `src/styles.css` | Design tokens and styles for both themes |
| `src/data/` | Question data generated from the notes |
| `vite.config.ts` | Build, web app manifest and service worker |

## Question data

```mermaid
flowchart LR
    Notes["notes/en and notes/tr"] --> Export["Export script"]
    Export --> Data["web/src/data/*.json"]
    Data --> Build["Vite build"]
    Build --> Pages["GitHub Pages"]
```

The generated JSON is committed, so the app builds without the export script. That script lives in `scripts/`, which is kept out of the public repository. The maintainer regenerates the data after the notes change.

Each language file is over 3 MB. The app downloads only the active language at startup. The service worker then caches both for offline use.

## URLs

| URL | Opens |
| :--- | :--- |
| `/` | Overview page |
| `/?view=practice` | Practice view |
| `/?q=mod1-q1` | A specific question. `#mod1-q1` also works. |

## Browser storage

All progress is kept in `localStorage`. Renaming a key or changing its format discards existing progress.

| Key | Content |
| :--- | :--- |
| `aws_quiz_history` | Selected options and result for each question id |
| `aws_quiz_bookmarks` | Bookmarked question ids |
| `aws_quiz_theme` | `light` or `dark` |
| `aws_quiz_lang` | `en` or `tr` |
| `aws_pwa_prompt_dismissed` | Whether the install prompt was dismissed |

## Deployment

Every push to `main` runs [`deploy-pages.yml`](../.github/workflows/deploy-pages.yml), which builds the app and publishes `web/dist` to GitHub Pages.
