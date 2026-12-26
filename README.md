# Portfolio

Chandana Srinivasa Yatisha's personal site: React + Vite, one column,
Courier Prime throughout, dark and light themes.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve the production build
```

## Editing content

Everything personal lives in `src/content/`; components only render it.
Search for `TODO:` to find placeholders. An empty string hides that link or line.

- `site.js`: name, intro (wrap a word in `*asterisks*` to italicise),
  intro links, experience, projects, "Currently", contact note.
  `linkedin` and `resume` are still empty.
- `books.js`: the Books shelf. Each book has a `spine` (colour, ink, finish,
  design, typeface) and optional reading notes, which open in a panel
  under the shelf: `marginalia` and `rereading` (Markdown), `passages` and
  `dateFinished`. Set `readingStatus: 'reading'` for the ribbon bookmark.
  Field reference is at the top of the file.
- `writing/*.md`: articles. Copy `_template.md` to `my-slug.md` and it appears
  in the Writing index and at `#/writing/my-slug`. Files starting with `_`
  and files with `draft: true` are skipped.

## Structure

- `src/App.jsx`: page composition and the home/article switch
- `src/lib/route.js`: tiny hash router (`#/writing/<slug>` = article)
- `src/lib/writing.js`: loads Markdown, front matter, reading time
- `src/components/`: one file per section. `Section.jsx` is the shared
  heading wrapper and `ArrowLink.jsx` is the ↗ link.
- `src/index.css`: design tokens (colours, type scale, spacing, textures) + reset
- `src/App.css`: component styles

The old floating message form (`MessageWidget.jsx`) is still there but off.
Set `profile.messageWidget: true` to turn it back on.
