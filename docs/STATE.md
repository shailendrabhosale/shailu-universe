# State

The handoff between sessions, laptop and cloud. Overwrite it, don't append: history lives in git.

- **Updated:** 2026-12-26
- **Works now:** the site is live at shailu-universe.pages.dev with four color modes. `npm run typecheck && npm test && npm run build` passes, 15 tests.
- **In progress:** branch `fix/terminal-radar-labels`: in terminal mode the radar bearings (300, 060) no longer sit behind the logo and the switch, the 5 km label moved off the Vlog coast pin and is hidden on phones, and the legend text fits its box.
- **Next:** first real content in `src/data/site.ts` once the channel links exist. They are blank on purpose for now.
- **Waiting on:** the is-a.bot domain pull request (free-domains/is-a.bot #1139). After the merge, add the domain under Custom domains in the Pages project.
- **Not verified:** the color switch under truly fast clicking in real Chrome, on laptop and phone. A cloud browser stepped through all four modes twice with the arrow keys on 2026-12-26 without a problem, but at about one switch a second.

## Decisions
| Date | Decision | Why | What it costs |
|---|---|---|---|
| 2026-12-24 | Channel links, video and games stay blank | The site speaks for itself for now | Visitors see "coming soon" notes |
| 2026-12-24 | Light is the default mode, even on dark devices | It's the designed look | Dark-mode visitors switch once |
