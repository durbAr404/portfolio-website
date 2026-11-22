# Sudipta Biswas Durbar — Portfolio

Personal portfolio site built with Next.js (App Router), TypeScript and hand-written CSS. No CSS framework and no UI library. Its only runtime dependencies are Next.js, React, Zod and Resend.

## Quick start (Windows, macOS or Linux)

```bash
npm install
copy .env.example .env.local     # macOS/Linux: cp .env.example .env.local
npm run dev                      # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server at http://localhost:3000. |
| `npm run typecheck` | Generates route types, then runs `tsc` in strict mode |
| `npm run lint` | ESLint with Next.js Core Web Vitals and TypeScript rules |
| `npm run build` | Production build |
| `npm run test:e2e` | Playwright end-to-end and axe accessibility tests. Run `npm run build` first, and `npx playwright install chromium` once. |
| `npm run check` | Runs typecheck, lint and build in one go |

## Where things live

```
src/
├── app/                     Routes (App Router)
│   ├── layout.tsx           <html>, fonts, theme + motion head script, header, footer
│   ├── template.tsx         Re-mounts per navigation (page entrance animation)
│   ├── fonts.ts             next/font/google: Archivo (variable width), JetBrains Mono
│   ├── page.tsx             Home
│   ├── about/  technical-focus/  experience/  contact/
│   ├── projects/page.tsx    Projects index
│   ├── projects/[slug]/     One statically generated route per case study
│   ├── api/contact/         Contact form endpoint
│   ├── icon.svg  apple-icon.tsx  opengraph-image.tsx  sitemap.ts  robots.ts  not-found.tsx
├── content/                 ← ALL site text lives here (site, projects, experience, technical-focus)
├── components/              Header, Footer, Logo, Motion, home/, projects/, contact/, ui/
├── motion/index.ts          Animation runtime (Warp jump background, particles, stacking cards, reveals, scroll spy…)
├── lib/                     Validation (Zod), email (Resend), rate limiting, flags
└── styles/                  tokens.css, base.css, layout.css, motion.css
tests/e2e/                   Playwright tests
.github/workflows/ci.yml     Typecheck, lint, build and e2e on every push
```

## Editing content

You never need to touch a component to change text.

- **Resume:** copy your PDF to `public/resume/Sudipta-Biswas-Durbar-Resume.pdf` (exact name). Resume buttons in the header, mobile menu, hero, red CTA band, About, Contact and footer open it in a new tab using the browser's PDF viewer.
- **Contact links:** in `src/content/site.ts`, fill in `email`, `linkedin`, `github` and `repository`. Anything left as `null` is hidden everywhere.
- **Project buttons (GitHub and View demo):** each project in `src/content/projects.ts` has a `links` block. `repo` shows the **View on GitHub** button (set to `null` to hide it; the Portfolio project is `null` until its repository is public). The **View demo** button is switched off: when a demo is live, uncomment the `demo:` line, put the URL there and delete `demo: null`. The buttons then appear on the homepage cards, the Projects page and the case study.
- **Projects:** each project is an object in `projects.ts`. Sections are lists of typed blocks: `text`, `list`, `definitions`, `architecture`, `table`, `stack`, `note` and `image`. Add a section by adding data. Add a project by adding an object; its page, sitemap entry and metadata are generated automatically. Set `featured: true` to show it on the homepage.
- **Screenshots:** each case study has a carousel. Drop images into `public/projects/<slug>/` named `screenshot-01.png`, `screenshot-02.png`… (`.jpg` and `.webp` also work). The slots and captions are listed in each project's `gallery` in `src/content/projects.ts`; a missing file shows a placeholder slide. Use 16:10 images (e.g. 1600×1000) for the best fit.
- **Experience:** `src/content/experience.ts` holds every role, grouped as Technical, Leadership, Work and Volunteering. Within a group, roles show in the order of the array (Work: MCEC, Strandbags, Security, Coles, McDonald's). A role with several positions at one employer uses `roles`, each with its own points.
- **Education:** shown on the About page with its result (Distinction), set in `src/content/site.ts`.
- **TODOs:** `grep -rn TODO src/content` lists every fact that still needs confirming.

## Design

- **Colours:** charcoal (`#1B1C1E`), shades of white (`#F5F4F2`, `#FFFFFF`) and shades of red (`#C8231B`, `#A91C16`, `#FF5A4D`, `#FBE3E0`), with a matching dark theme. Tokens are in `src/styles/tokens.css`; charcoal blocks (`.char`) stay dark in both themes.
- **Fonts:** Archivo, a variable font whose width axis gives expanded cuts for headings and normal width for text, plus JetBrains Mono for labels. Set up in `src/app/fonts.ts`.
- **Layout:** a 12-column grid with hairline rules and almost-square corners. Top header navigation; case studies add a sticky "On this page" sidebar that highlights the section you're reading.

## Animation

Everything lives in `src/motion/index.ts` and `src/styles/motion.css`:
- **Hero box:** dot-matrix particles spell the highlight words (RAG, 215 DOCS, AI AGENTS…) and scatter from the pointer. Under them a typewriter line, with a red cursor, deletes and retypes a one-line description for each word. Words and lines are the `highlights` array in `src/components/home/Home.tsx`. The box and the open-to-work badge have a rotating red glow border (`.glow-border` in `layout.css`).
- **Featured projects:** on the homepage each card enters with a red curtain sweep (`data-reveal="curtain"`).
- **Stacking project cards:** sticky, flat cards; the one underneath scales down and dims as the next slides over it.
- **Terminal:** a working terminal on the homepage (`help`, `skills`, `projects`, `open <n>`, `cd <page>`, `theme`, `hire`, `clear`…), with history and Tab completion.
- **Background ("Warp jump"):** fixed on every page. Subtle signal waveforms run across the top band with red packets riding them. Behind everything, stars drift slowly toward the viewer; moving the pointer adds parallax, and clicking empty space triggers a warp burst from the click point that settles back down. Clicks on links, buttons, form fields and the hero box never trigger it. Plain canvas, no libraries; pauses when the tab is hidden. Strengths are set by `RIBBON_STRENGTH` and `WARP_STRENGTH` in `src/motion/index.ts`.
- **Highlighter:** a red rule draws under key phrases (`<span className="mark">`).
- **Entrances:** heading words rise in, blocks fade up, and lists stagger (`data-reveal="up" | "words" | "stagger" | "curtain"`). They replay in both directions: an element resets once it fully leaves the screen and animates again when it comes back. Count-up numbers run once.
- **Interaction:** the normal system cursor everywhere (a red dot follows the pointer only inside the hero box), buttons whose fill wipes across without moving, accordions, and a screenshot carousel.
- **Page transition:** a charcoal curtain (1.1 s) shows the next page's name over a red rule, then lifts away.
- **Technical Focus:** every area starts closed; the + toggles have a glowing red border.
- **Case studies:** a red reading-progress bar and a scroll-spy contents sidebar.

All of it respects "reduce motion".

## Logo and favicon

The mark (three data rows on a charcoal tile, one ending in a red point) is drawn in `src/components/Logo.tsx` and `src/app/icon.svg`. To replace it, update both files and keep the SVG to plain shapes.

## Deploying (Vercel + Resend)

The site is production-ready: static pages, one server route for the contact form, security headers (including a Content Security Policy and HSTS in production), sitemap, robots, Open Graph images and a custom 404.

### 1. Make the contact form send real emails (about 5 minutes)

1. Sign up at [resend.com](https://resend.com) **using sudipta.work.009@gmail.com**. This matters: until you verify your own domain, Resend can only deliver to the address your account is registered with.
2. In Resend, go to **API Keys → Create API key** (permission: *Sending access*). Copy the key. It starts with `re_`.
3. For local testing, copy `.env.example` to `.env.local` and fill in:
   ```
   RESEND_API_KEY=re_your_key_here
   CONTACT_TO_EMAIL=sudipta.work.009@gmail.com
   CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
   ```
4. Run `npm run dev`, open http://localhost:3000/contact, send a test message, and check your inbox (and spam folder the first time). Replying to it replies to the visitor, because the email's `replyTo` is their address.

Never put the key in code or commit `.env.local` (it's already in `.gitignore`).

### 2. Deploy to Vercel

1. Push the project to a GitHub repository.
2. At [vercel.com](https://vercel.com), choose **Add New → Project**, import the repository and keep the defaults (it detects Next.js).
3. Before the first deploy, open **Environment Variables** and add:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | Your live URL, e.g. `https://sudipta-portfolio.vercel.app` |
   | `RESEND_API_KEY` | The `re_…` key from step 1 |
   | `CONTACT_TO_EMAIL` | `sudipta.work.009@gmail.com` |
   | `CONTACT_FROM_EMAIL` | `Portfolio <onboarding@resend.dev>` |

4. Deploy, then send yourself a message from the live contact page.

### 3. Recommended next steps

- **Custom domain:** buy a domain, add it under the Vercel project's **Domains**, then verify it in Resend (**Domains → Add domain**, add the DNS records it shows). Switch `CONTACT_FROM_EMAIL` to something like `Portfolio <contact@yourdomain.com>` and update `NEXT_PUBLIC_SITE_URL`.
- **Shared rate limiting:** create a free Upstash Redis database and add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Without them the limit is per server instance.
- **Screenshots:** add them to `public/projects/<slug>/` (see Editing content).
- Once the site is live, update the Portfolio Platform `status` in `src/content/projects.ts` and set its `repo` link.

If email isn't configured, the form tells visitors it's temporarily unavailable and offers your email address instead, so no message is silently lost.

## How the contact form is protected

Requests pass through these checks in order:

1. Same-origin check
2. JSON-only content type and a 20 KB size limit
3. Honeypot field and a minimum fill time of 3 seconds. Bots get a fake success response.
4. The same Zod schema the browser uses
5. Rate limit: 5 valid messages per 10 minutes per IP
6. Resend, with `replyTo` set to the visitor and all HTML escaped

The API key exists only on the server.
