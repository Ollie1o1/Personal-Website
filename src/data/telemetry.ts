import type { Stat } from '../lib/schema';

// Verified against ~/Projects/options (origin/main) on 2026-11-30:
//   commits  git rev-list --count HEAD            -> 1,573
//   tests    grep -rh "def test_" tests | wc -l   -> 7,085 (floor; not a pytest-collected count)
//   LOC      tracked *.py via wc -l               -> 278,130
export const telemetry: { asOf: string; cells: Stat[] } = {
  asOf: 'Nov 2026',
  cells: [
    { k: 'Screener tests', v: '7,000+' },
    { k: 'Screener commits', v: '1,573' },
    { k: 'Screener Python LOC', v: '278k' },
    { k: 'Emulators built', v: '2' },
  ],
};
