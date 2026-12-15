import type { Stat } from '../lib/schema';

// Verified against Ollie1o1/options (origin/main) on 2026-12-14:
//   commits  git rev-list --count HEAD            -> 1,747
//   tests    def test_ across tracked tests/*.py  -> 7,846 (floor; not a pytest-collected count)
//   LOC      tracked *.py line count              -> 355,500
export const telemetry: { asOf: string; cells: Stat[] } = {
  asOf: 'Dec 2026',
  cells: [
    { k: 'Screener tests', v: '7,800+' },
    { k: 'Screener commits', v: '1,747' },
    { k: 'Screener Python LOC', v: '355k' },
    { k: 'Emulators built', v: '2' },
  ],
};
