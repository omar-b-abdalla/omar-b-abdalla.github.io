# omar-b-abdalla.github.io

My personal site: work, notes and a couple of puzzles. Built with [Astro](https://astro.build) and published on GitHub Pages.

The notes are not stored here. At build time the [devnotes](https://github.com/omar-b-abdalla/devnotes) repository is checked out into `.devnotes/`, and every note marked `status: published` becomes a page.

## Run it locally

```sh
npm install
git clone https://github.com/omar-b-abdalla/devnotes .devnotes   # or set DEVNOTES_DIR to an existing clone
npm run dev       # http://localhost:4321
npm test          # Sudoku generator, chess puzzle, optimizers
npm run check:math  # lists math that will typeset badly; fails on KaTeX errors
npm run build     # writes dist/
```

## How the notes are read

| In devnotes | On the site |
| --- | --- |
| A folder whose `README.md` has a `subject:` line | A subject page, `/notes/<folder>/` |
| `story.md` in that folder | Listed first, as "Start here" |
| Any other `.md` file with `status: published` | A note page, `/notes/<folder>/<file>/` |
| A file with `status: draft` (or no status) | Nothing |
| Links between notes and to images | Rewritten to the site's pages and files |
| ```` ```mermaid ```` blocks | Drawn in the browser |
| `$...$` and `$$...$$` (also `$$...$$` on one line) | Typeset with KaTeX |
| `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, ... (GitHub alerts) | Callout boxes |
| `## Objectives`, `## Key takeaways` sections | Drawn as a box |
| The first `# ` heading | The page title, with course, chapter, reading time and last change under it |

`src/lib/devnotes.mjs` holds these rules; `src/content.config.ts` loads the files.

## Where things are

- `src/data/site.ts`: the text about me, the projects and the CV.
- `src/components/`: the optimizers at the top, the chess puzzle and the Sudoku.
- The chess puzzle asks Lichess for a random puzzle (`/api/puzzle/next`, no sign-in) from the visitor's browser, one request at a time. If Lichess is down or answers 429, it waits a full minute before asking again, as Lichess's API rules say, and shows one of the saved puzzles in `src/data/puzzles.json` meanwhile. To refresh that set: `node scripts/save-puzzles.mjs tests/fixtures/*.json`.
- `src/lib/`: the logic behind them, with tests in `tests/`.
- `.github/workflows/deploy.yml`: builds and publishes on every push, once a day, and when devnotes asks.

## Rebuild when a note changes

The daily build picks up new notes on its own. To rebuild at once, add a workflow to devnotes that sends a `devnotes-updated` repository dispatch to this repository, using a token with access to it.
