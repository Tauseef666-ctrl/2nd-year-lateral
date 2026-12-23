# Good first issues

Five small, useful starter tasks for new contributors. None need deep knowledge of the codebase.
Open an issue first (or comment on an existing one) so nobody duplicates work.

## 1. Submit a missing previous-year paper

The papers bank currently holds two 2026 odd-semester papers (Applied Physics-I and DBMS). If you
have an older BTEUP CSE paper (Sem 1 or Sem 3–6), photograph or scan it and submit it through the
[paper-submission template](https://github.com/Tauseef666-ctrl/2nd-year-lateral/issues/new?template=paper-submission.yml).
No coding required. See "Adding previous-year papers" in [CONTRIBUTING.md](../CONTRIBUTING.md).

## 2. Verify one-shot video links for one subject

YouTube videos go private or get removed. Pick a subject in `src/data/one-shots.ts`, check each
`videoId` against the oEmbed endpoint (`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json`),
and replace any dead IDs with a live pick. Do not guess IDs — only verified links.

## 3. Add quiz MCQs for an under-covered module

`src/data/quiz.ts` powers the topic-wise quiz bank. Add 5–10 questions for a module with few or no
questions, each with four options, the correct `answerIndex`, a difficulty tag and a one-line
`explanation` (required by the growth policy in that file). Check existing module IDs before adding.

## 4. Expand chapter notes for one module

Chapter notes live in `src/data/notes/` (one file per subject). Pick a module and add accurate,
syllabus-aligned sections using the `ChapterNote` shape in `src/types.ts` — short points with
bold key terms work best. Keep it factual and avoid copying textbook text.

## 5. Fix a typo or broken link in the docs or UI copy

Read through `README.md`, `CONTRIBUTING.md`, or the pages in `src/pages/` and fix a typo, unclear
sentence or stale label. For UI copy changes, run `npm run lint` and `npm run build` before opening
the PR.
