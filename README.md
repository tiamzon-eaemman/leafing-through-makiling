# Leafing Through Makiling

*A HUME 100 Photo Journal from the Makiling Botanic Gardens. Turning pages, finding perspectives.*

An interactive photo journal for a HUME 100 experiential learning activity at the
University of the Philippines Los Baños. It reads like a field notebook: a cover and seven photo
pages that turn like paper, with two favorite highlights and three takeaways tied to HUME 100
Modules 2.1–2.3.

## Features

- **A real book.** Two-page spreads on wide screens, one page at a time on phones; same eight pages
  in the same order everywhere. Pages sized to fill the screen. Grab any page and drag it: the
  leaf follows your mouse or finger with light and shadow, and finishes or falls back when you
  let go. Buttons and keys play the same turn on their own.
- **Navigation that never makes you guess.** Previous / Next buttons, clickable page corners,
  chapter bookmarks (Cover, Highlights, Takeaways, Closing), keyboard (← → PageUp PageDown Home End),
  drag or swipe, and deep links (`#cover`, `#page-1` … `#page-7`) that work with browser Back/Forward.
  The last page offers **Back to cover** instead of looping.
- **Accessible.** Page changes are announced to screen readers; turning-page copies are inert;
  focus is kept or restored; photo viewer and Sources dialog close with Escape and return focus;
  44 px touch targets; contrast checked against WCAG AA.
- **Motion switch.** *Page animation: on/off* in the footer (remembered) turns every animation
  off; pages then switch with a short fade. A **Reading view** shows every page in one scrolling
  column.
- **Private by construction.** Web copies of photos are re-encoded with all EXIF/GPS metadata
  removed; originals never enter the repository. Fonts are self-hosted (no third-party requests).

## Run it

Requires Node.js 20+.

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type check + production build into dist/
npm run preview      # serve the production build
```

Checks:

```bash
npm run lint         # oxlint
npm test             # navigation and content-structure tests (vitest)
npm run check:content  # lists every unfinished "To write" item; must pass before submission
```

## Editing the journal

All words and photo choices live in **`src/data/journal.ts`**. Layout and animation code never
needs to change.

- **Text.** Edit the strings. Anything still written as `{ pending: '…' }` shows on the site as a
  dashed **To write** note, and `npm run check:content` lists it.
- **Takeaways.** Each takeaway page has a `lesson` block: `label` (Takeaway 01–03), `theme`
  (our idea), `module` (exact module title) and `concept` (what the module teaches, paraphrased).
  Our interpretation goes in `paragraphs`, kept separate from the course concept.
- **Sources & credits** are the `sources` and `credits` lists at the bottom of the file.

### Changing photos

1. Put the original photos in `../photos-original` (outside this repo; it is never committed).
2. Map a short id to each original filename in `scripts/photo-selection.json`.
3. Run `npm run photos`. This writes `public/photos/<id>-640/1280/1920.webp` with orientation
   applied and all metadata stripped, and prints each photo's width × height.
4. In `journal.ts`, use the id as `file`, set `width`/`height`, choose a `frame` crop such as
   `[4, 3]`, and a `focal` point such as `'50% 60%'` so faces and subjects stay in frame.

`npm run thumbs` makes small review thumbnails in `../planning/thumbs` for choosing photos.

## Project structure

```text
src/
  components/
    JournalBook.tsx      book viewer: state, URL hash, turning, keyboard and swipe
    bookModel.ts         page ↔ spread maths, labels, chapters (unit-tested)
    JournalPage.tsx      one journal page and its layout variants
    CoverPage.tsx        cover and inside back cover
    PageNavigation.tsx   bookmarks and Previous/Next controls
    PhotoFrame.tsx       framed photo with responsive srcset
    PhotoLightbox.tsx    accessible photo viewer (native <dialog>)
    ReadingView.tsx      single-column reading mode
    SourcesDialog.tsx    Sources & Credits panel
  data/journal.ts        ← all content
  styles/                base, book and page styles
scripts/                 photo processing and content check
public/photos/           optimized, metadata-free photos only
```

## Deploying (Vercel)

The site is static. Vercel detects Vite automatically (build `npm run build`, output `dist`).

```bash
npx vercel login       # once, in your own terminal
npx vercel             # preview deployment
npx vercel --prod      # production deployment
```

Or import the GitHub repository at vercel.com/new: every push to `main` then redeploys.
To update the site later: edit `journal.ts` (and photos if needed), run `npm run build` to check,
commit, and push (or run `npx vercel --prod`).

## Credits

Course concepts are paraphrased from HUME 100 Module 2.1–2.3 lecture slides ("Nature & Scope of
Human Ecology"); module files are not included. Plant and place facts come from the interpretive
signs at the Makiling Botanic Gardens, as photographed during the visit. Photographs are by the
author and companions, used with permission. Built with React, TypeScript and Vite, with help from
Claude Code.
