# S. Darnish — Engineering Portfolio Dashboard

Premium, production-quality portfolio for **S. Darnish**,
Robotics and Automation engineering student at **PSG College of Technology**.
LinkedIn: https://www.linkedin.com/in/s-darnish-395199242/
GitHub (verified live): https://github.com/IZUMI-Xprime

Technical-minimalism interface, reworked from the
[portfolio-base](https://github.com/aaruthrun-beep/portfolio-base) reference:
warm paper canvas, editorial serif display type, mono technical labels, a single
deep-cobalt accent, and sharp hairline geometry. No fabricated credentials, no
fake stats, no dead buttons. The design tokens live in `src/app/globals.css`;
the redesign log is in `PROGRESS.md`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (verified ✓)
npm run start    # serve production on :3000
npm run lint
npm run resume         # regenerate Darnish_Sivaraj_Robotics_Automation_Resume.pdf
npm run resume:verify  # 30 text/metadata/honesty checks on the PDF
```

## Architecture

```
src/
  app/
    page.tsx                 # home — composes all sections
    layout.tsx               # SEO + OG + favicon + nav/footer shell
    not-found.tsx            # professional 404 (verified: returns 404)
    projects/[slug]/page.tsx # 5 static case studies: overview, problem,
                             # objectives, HW/SW arch, methodology, challenges,
                             # testing, results+limits, future, stack, prev/next
    api/contact/route.ts     # validated contact endpoint (logs; wire SMTP/Resend to email)
    api/github/route.ts      # GitHub proxy (cached 1h)
    globals.css              # design tokens (#090B10 … #38E1FF), grid, glass
  components/
    layout/Navbar.tsx Footer.tsx
    hero/Hero.tsx + HeroVisual.tsx   # canvas coordinate-system + particle network
    about/About.tsx
    skills/Skills.tsx                # 8 categories, honest depth labels (no %)
    projects/Projects.tsx            # expandable cards w/ pipeline strips
    projects/SystemDiagram.tsx      # honest SVG schematics (illustrative, never fake data)
    workflow/Workflow.tsx            # IDEA→…→OPTIMIZATION pipeline
    background/Background.tsx        # Experience + Education + Certifications
    github/Github.tsx                # live sync w/ honest static fallback
    contact/Contact.tsx              # validated form + status feedback
    ui/Reveal.tsx BrandIcons.tsx
  data/
    profile.ts    # ★ verified identity: PSG, Coimbatore, 25r432@psgtech.ac.in
    projects.ts   # ★ EDIT ME — wildlife-sentinel repo verified; rest private
    skills.ts     # ★ EDIT ME — skill groups
    background.ts # ★ verified education; no invented dates/GPA/employment
  lib/utils.ts    # resume PDF path constants
  scripts/
    generate-resume.mjs  # pdfkit ATS one-pager → public/*.pdf
    verify-resume.mjs    # pdf-parse extraction + honesty assertions
  public/
    S_Darnish_Robotics_Automation_Resume.pdf  # generated, served at /…
```

## Tech

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Framer Motion · Lucide icons (brand marks as custom SVG — new Lucide removed them)

## Content honesty rules enforced

- Project `status: completed | ongoing | concept` shown on every card.
- GitHub shows live repos only when `GITHUB_USERNAME` is set; otherwise
  project mirrors with **no stars/forks** + explicit notice.
- Education / employment placeholders say `VERIFY VIA LINKEDIN` — set them in
  `src/data/background.ts`. No invented colleges, employers, or certificates.
- Every button works: nav scrolls, CTAs anchor/download, repos link or state
  `repo private / on request`, contact validates client + server.

## Needed from you (LinkedIn blocked automated access — HTTP 999)

1. `src/data/profile.ts` — confirm `EMAIL`, `location`, `headline`, `GITHUB_USERNAME`.
2. `src/data/background.ts` — institution, degree, department, timeline; formal
   employment entries; real certificate issuers + URLs (move to `completed`).
3. `src/data/projects.ts` — paste real GitHub `repo` URLs to activate links.
4. Optional: set `NEXT_PUBLIC_SITE_URL` for canonical OG URLs; add portrait +
   project diagrams to `public/` (none used — no stock images by policy).

## Deploy

- **Vercel:** import repo → framework Next.js → deploy (no env required).
- **Netlify / self-host:** `npm run build && npm run start` (Node 20+).
- Custom domain: set `NEXT_PUBLIC_SITE_URL=https://yourdomain` before build.
