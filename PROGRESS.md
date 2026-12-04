# UI Redesign — Progress Log

Reference: [`aaruthrun-beep/portfolio-base`](https://github.com/aaruthrun-beep/portfolio-base) —
static, dependency-free engineering portfolio built around **technical minimalism**:
warm paper canvas, editorial serif display type, mono technical labels, one deep-cobalt
accent, and sharp geometry drawn with 1px hairlines instead of shadows or glows.

The portfolio **content** came from the existing `src/data/*.ts` — no claims were
added or rewritten by the redesign. Only the interface layer was rebuilt. A later
follow-up removed four systems from the catalogue (see “System removals”).

## Design language adopted

| Token | Reference value | Where it lives now |
| --- | --- | --- |
| Canvas / background | `#F0EFE9` warm white | `html`, `body`, all sections |
| Card surface | `#FAFAF7` | preview frames, panels |
| Subtle surface / band | `#EDEAE4`, `#F5F3EE` | alternating sections, plates |
| Ink (primary text) | `#202522` | headings, body emphasis |
| Secondary / muted text | `#58605C`, `#646B67` | prose, captions, labels |
| Hairline border | `#D8DAD4`, strong `#C3C6BD` | every divider and card edge |
| Accent | `#315C9B` deep cobalt | active states, italic display words |
| Radii | 0–2px (sharp) | cards, buttons, frames |
| Type | DM Serif Display · Inter · JetBrains Mono | display / body / labels |

## What changed

1. **Design tokens & utilities — `src/app/globals.css`**
   Rewritten from a dark "void/surface/accent-orange" system to the reference's
   light technical-minimalism tokens. Added `.tick-label` (mono uppercase
   eyebrows), `.drafting-frame` (cobalt corner ticks on mounted plates),
   `.card-hover`, light scrollbars, cobalt focus rings, and a faint ink drafting
   grid replacing the old white-on-black grid. Hairlines now use `#D8DAD4`.

2. **Typography — `src/app/layout.tsx`**
   `Space Grotesk / Instrument Serif / JetBrains Mono` →
   `Inter / DM Serif Display / JetBrains Mono`, matching the reference's
   editorial serif + humanist sans + technical mono pairing. Body shell switched
   to the warm paper canvas and ink text; metadata, keywords and OG copy kept.

3. **Navigation — `src/components/layout/Navbar.tsx`**
   Transparent pill header → paper-toned hairline bar with the reference's small
   cobalt square brand mark, mono location label, underline-on-hover nav links,
   and an underlined mono `Resume ↓` link instead of a bordered pill.
   Mobile menu restyled with hairline rules.

4. **Hero — `src/components/hero/Hero.tsx`**
   Full-bleed dark 3D stage → editorial two-column composition:
   mono eyebrow with cobalt square, oversized `DM Serif Display` name with an
   italic cobalt surname, lead + body prose, sharp mono action buttons, and a
   hairline "On the bench" status line. The 3D hardware studio is now a mounted
   plate in a drafting-ticked frame (aspect 3:4) with a mono caption, mirroring
   the reference's portrait plate.

5. **Section headings — `src/components/ui/Reveal.tsx`**
   `SectionHeading` now renders the reference's `INDEX / EYEBROW` mono label
   with a cobalt square and a serif display title; every home section
   (Work, Hardware, Ledger, Contact) inherits it.

6. **Section titles** — Work index, showcase reel, ledger, contact, 404 and
   project case studies converted from tight sans-semibold to serif display
   (`font-serif`), with the same accent-italic emphasis span.

7. **Footer — `src/components/layout/Footer.tsx`**
   Dark strip → `#EDEAE4` band with blanket hairline, brand mark, lead line,
   mono link row, and a legal/verification line.

8. **Palette sweep across every remaining surface** (all section components,
   case-study ledger, media showcase, diagram views and their 3D scenes):
   every dark surface, neon accent, white-opacity border, and soft radius was
   remapped in place — `#09090B → #F0EFE9`, `#FF5520 / #38E1FF / #4F7CFF → #315C9B`,
   `#F4F4F0 → #202522`, muted greys → `#58605C / #646B67`,
   `white/[0.08]` borders → `#D8DAD4`, `rounded-2xl/xl/lg/md → 2px`.

9. **Per-system accents** — the neon project colours (`#38E1FF`, `#22D3EE`,
   `#4F7CFF`, `#A78BFA`, `#34D399`, `#FBBF24`, `#F472B6`) were replaced with a
   restrained print palette that stays legible on paper and still separates the
   the systems: cobalt `#315C9B`, deep teal `#2F6B62`, slate `#44586B`,
   plum `#6B4E72`, deep green `#3F6B4A`, ochre `#9A7B33`, oxblood `#8A4B3C`,
   graphite `#5A5F6B`, umber `#6E5A3A`. Status badges moved from
   `emerald-300 / sky-300 / amber-300` to darkening paper-safe tones.

10. **3D scenes** (studio stage, system dioramas, hero stage, career
    constellation): fog colour follows the paper canvas (`#F0EFE9`), grids
    became hairlines, and the neon cyan/blue lights are now cobalt accent
    lights so the hardware reads as dark parts on a lit bench. Transparent
    canvas (`alpha: true`) is retained, so the scenes sit on the page.

## Verification

- `npx tsc --noEmit` — clean.
- `npm run build` — clean (15 routes, all case studies pre-rendered).
- `npx next dev` — started for review.

Not checked: no browser click-through or screenshot review of the rendered
pages was performed.

## Content status (unchanged)

- `src/data/profile.ts` — verified identity: PSG College of Technology,
  Coimbatore, `darnishcnpm@gmail.com`, `@IZUMI-Xprime`.
- `src/data/projects.ts` — five systems with explicit
  `completed | ongoing | concept` status, demonstrated results and stated
  limitations; live GitHub links only where a public repo exists.

## System removals (follow-up request)

Removed from the catalogue and every generated route:

- **AeroBOS** (`aerobos`) — Software-defined BOS optical gas imaging.
- **Custom Flight Controller + Universal ESC** (`flight-controller-esc`).
- **Robotics & ROS 2 Laboratory** (`ros2-robotics`).
- **UNO-Q Multiplayer Server** (`uno-q-server`).

Surviving systems renumbered `01`–`05`: Wildlife Sentinel, Autonomous
Hexacopter, Monocopter + 20A 6S FC-ESC PCB, Aakruti 2026 MASR, JASC–JANATICS
Bearing Assembly. The empty *Infrastructure* filter tab and the AeroBOS repo→case
study mapping were removed; the hero bench line and metadata keywords were
updated, and the OpenCV AI Competition achievement in `src/data/background.ts` was
reworded so the visible ledger no longer cites AeroBOS. Unused diagram kinds
(`aerobos`, `ros2`, `server`, `avionics`) remain in the type/3D switch as dead code, and the unused `src/data/career3d.ts` node still names
AeroBOS — neither is
rendered anywhere.

## JASC–JANATICS media & build journal

- Added the four Fusion 360 / CAD images (two isometric views, plan view, working
  assembly with the browser tree) to `public/media/janatics/` and wired them into the
  JASC–JANATICS project through a new `media` gallery block.
- Added an optional `journal` field (`ProjectJournalEntry`) rendered as
  **08 — Journal / Build Journal**, and populated the JASC–JANATICS entry with the
  five build stages already documented in its methodology, testing, and limitations
  sections — task study, CAD assembly, pneumatics & sensing, PLC sequencing, cycle
  validation. No dates, metrics, or claims beyond the existing entry were invented.
- Hero portrait plate: the `StudioStage3D` canvas was removed from the hero and
  replaced with the portrait photo (`public/media/profile/portrait.webp`, served via
  `next/image` with "Plate 01 — portrait"). The `SD` monogram is kept as the fallback
  if `profile.portrait` is ever emptied. `src/components/three/StudioStage3D.tsx` is
  now unused.
- `src/data/background.ts`, `skills.ts` — education, internships and
  capability groups carried over verbatim.

## Case studies: 2D schematic only

- The animated `SystemDiorama3D` blueprint was removed from every case study.
  `ProjectArchitectureView` now renders `SystemDiagram` under a static **System
  Schematic** label; the 3D/2D toggle and its `useState` were deleted.
- The Work index preview panel falls back to the same 2D schematic for projects
  without photos. No case-study page contains a `<canvas>` any more.

## Resume refresh (supplied resume)

- `scripts/generate-resume.mjs` was rebuilt from the supplied resume text: the
  project list is now its four entries with their verbatim bullets, the ZF Wind
  Power internship carries all six bullets, and the achievements are unchanged.
  The open-source *Wildlife Sentinel / image-recognition* project line is not in
  the supplied resume and was therefore dropped from the PDF.
- Regenerated `public/Darnish_Sivaraj_Robotics_Automation_Resume.pdf` (2 pages,
  8012 bytes); `npm run resume:verify` passes all checks.
- `src/data/background.ts` OpenCV achievement note now names both submissions —
  AeroBOS and Wildlife Sentinel.

## Aakruti 2026 MASR gallery

- Added the eight supplied CAD / render / built-arm images to
  `public/media/masr/` and wired a `media` gallery block into the
  `aakruti-2026-masr` entry (gallery label *CAD, RENDERS & BUILT ARM*).
  Captions describe only what is visible in each image — no dimensions,
  actuator specs or test results were invented.
