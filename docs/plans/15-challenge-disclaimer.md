# Plan 15: "Why we made these challenges" disclaimer

**Status: ✅ Done (2026-12-30).** Built with the defaults below.

**Why:** the pages don't clearly explain why the challenges exist, and the current intro ("…so anyone can experience a website using different assistive technologies") could sound like an empathy exercise.

## Copy (exact)

> **Why we made these challenges**
>
> These challenges help people who are new to assistive technology learn how it works and how HTML affects it. They are not meant to simulate having a disability. People who use assistive technology know their tools well, so their experience is very different from trying one for the first time.

## Where it goes

| Page | Route | How it gets there |
|---|---|---|
| Main challenges page | `/ctf` | Edit `src/pages/ctf.tsx` |
| Request Information | `/admissions/request-info` | Shared `ChallengeBanner` |
| Application for Admission | `/admissions/apply` | Shared `ChallengeBanner` |
| Class Registration | `/portal/registration` | Shared `ChallengeBanner` |
| Campus Map | `/campus-map` | Shared `ChallengeBanner` |

All four challenge pages get their intro from one place (`src/ctf/ChallengeBanner.tsx:81-85`), so the four page files don't change.

## Changes

1. **`src/ctf/challenges.ts`**: export the heading and text once (`WHY_TITLE`, `WHY_TEXT`), so the five pages can't drift apart.
2. **`src/ctf/ChallengeBanner.tsx`**, start view: replace the intro paragraph with
   - an `<h3 className="ctf-h">` heading (the bar's title is the `<h2>`),
   - the disclaimer paragraph, keeping the `ctf-context` class,
   - "Learn more about Pope Tech Challenges" in its own paragraph, still linking to `/ctf`.
3. **`src/pages/ctf.tsx`**: add a `<section>` with an `<h2 className="cp-h2">` between the hero and "Choose your challenge", so people read it before picking one. No "Learn more" link here, since this is the page it links to.
4. **`src/styles/features/ctf-page.css`**: one rule for the new section's text width and size. The bar needs no new CSS.

## Decisions to confirm

| # | Question | Default |
|---|---|---|
| D1 | On challenge pages, should the disclaimer stay after **Start Challenge** is pressed? | **No.** It replaces the intro, which shows only in the start view. The name step, instructions, run and results stay as they are. |
| D2 | Some `/ctf` card copy still reads like a simulation: "with your monitor off", "without lifting a finger", "without seeing the form". Change it too? | **Not in this change**, because the request doesn't cover it. It does sit right below a disclaimer saying the opposite, so it's worth a follow-up with approved copy. |

## Tests

- **Unit (`src/a11y/engine.test.tsx`)**: for each of the four challenges, the bar shows the heading at level 3, the full text, and the "Learn more" link pointing to `/ctf`. The old intro is gone.
- **End-to-end (`e2e/ctf.spec.ts`)**: `/ctf` shows the heading at level 2 with the full text, and an axe check of the new section passes. The existing axe test already covers the start view on all four challenge pages.
- **Run:** `npm run typecheck`, `npm run lint`, `npm test`, `npx playwright test e2e/ctf.spec.ts`.
- **By eye:** all five pages at desktop and 320px wide. The bar gets taller, so check that **Start Challenge** is still easy to find.

## Docs

- Add this plan to the table in `00-overview.md`, and set its status to done when it ships.
- Note in plan 13 §4a that this copy replaces the old intro line.

## Done when

- [x] The full disclaimer is on all five pages.
- [x] "Learn more about Pope Tech Challenges" still links to `/ctf` from all four challenge pages.
- [x] The old intro appears nowhere in `src/`.
- [x] The checks above pass.
