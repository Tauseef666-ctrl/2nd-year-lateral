import type { Paper } from '../../types';

/**
 * BTEUP previous-year question papers - 2026.
 *
 * Contributed during the Nov-Dec 2026 odd-semester cycle (TODO 1.11). Both
 * entries are `verified: false` until checked against the official scheme
 * (TODO 6.3). Physics is the 18 Nov 2026 paper (Code 4102); DBMS is the
 * 30 Nov 2026 paper (Code 2131).
 */
export const PAPERS_2026: Paper[] = [
  {
    id: '2026-odd-s1-physics1',
    year: 2026,
    session: 'odd',
    semester: 1,
    subjectId: 'physics1',
    kind: 'regular',
    fileUrl: '/papers/2026/2026-odd-s1-physics1.pdf',
    pages: 4,
    sizeKb: 371,
    source: 'contributed',
    contributedBy: '@Tausiiii',
    verified: false, // pending maintainer check against the official scheme (TODO 6.3)
  },
  {
    id: '2026-odd-s3-dbms',
    year: 2026,
    session: 'odd',
    semester: 3,
    subjectId: 'dbms',
    kind: 'regular',
    fileUrl: '/papers/2026/2026-odd-s3-dbms.pdf',
    pages: 1,
    sizeKb: 171,
    source: 'contributed',
    contributedBy: '@Tausiiii',
    verified: false, // pending maintainer check against the official scheme (TODO 6.3)
  },
];
