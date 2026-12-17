# Arun Jayakumar — Portfolio

Personal portfolio for a Senior Mobile Engineer (Flutter & iOS).

**Live site:** https://arunjayakumar-portfolio.vercel.app
Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **Lucide** icons.

All content comes from the resume, and lives in a single typed file: `src/data/resume.ts`.

---

## 1. Folder structure

```
portfolio/
├── public/
│   └── resume.pdf                 ← served at /resume.pdf (Download Resume buttons)
├── src/
│   ├── app/
│   │   ├── layout.tsx             ← fonts, SEO / Open Graph metadata, theme bootstrap
│   │   ├── page.tsx               ← assembles all sections + JSON-LD (schema.org Person)
│   │   ├── globals.css            ← design tokens (colors) for dark + light themes
│   │   ├── icon.svg               ← "AJ" initials favicon
│   │   ├── opengraph-image.tsx    ← generated 1200×630 social preview image
│   │   ├── robots.ts / sitemap.ts
│   ├── components/
│   │   ├── layout/                ← Navbar, Footer, ThemeToggle
│   │   ├── sections/              ← Hero, HeroVisual, About, Skills, Experience, Projects, Education, Contact
│   │   ├── projects/              ← ProjectMockup (illustrative phones), ProjectModal (accessible dialog)
│   │   ├── ui/                    ← Section, Button, Tag, Avatar, Reveal, SocialLinks, icons
│   │   └── providers/             ← MotionProvider (respects reduced motion)
│   ├── data/
│   │   ├── resume.ts              ← ALL portfolio content (typed)
│   │   └── site.ts                ← site URL, SEO title/description/keywords
│   ├── hooks/useActiveSection.ts  ← active nav highlighting
│   └── lib/theme.ts               ← theme storage key + no-flash init script
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## 2. Requirements

- Node.js 20.9 or newer (tested with Node 24)
- npm

## 3. Install

```powershell
npm install
```

## 4. Local development

```powershell
npm run dev
```

Open http://localhost:3000.

Other scripts:

```powershell
npm run build
```

```powershell
npm run start
```

```powershell
npm run typecheck
```

## 5. Your resume PDF

The **Download Resume** buttons link to `/resume.pdf`, which is the file at `public/resume.pdf`.
It currently holds a copy of `Arun_jayakumar_senior_mobile_application.pdf`.

To update it, replace the file and keep the name:

```powershell
Copy-Item "C:\path\to\your-new-resume.pdf" ".\public\resume.pdf" -Force
```

The downloaded file name is set by the `download="Arun_Jayakumar_Resume.pdf"` attribute in
`src/components/layout/Navbar.tsx` and `src/components/sections/Hero.tsx`.

## 6. Customizing

### Content (text, experience, skills, projects, education)
Edit `src/data/resume.ts`. Every section reads from it, and TypeScript will flag missing fields.

- **Profile / hero**: `profile` (name, title, headline, intro, availability, email, phone).
- **About**: `aboutParagraphs` and `focusAreas`.
- **Skills**: `skillGroups` (no proficiency percentages, by design).
- **Experience**: `experiences` (first 5 highlights show; a "Show all" button reveals the rest).
- **Education**: `education`.

### Projects
Add or edit entries in `projects` in `src/data/resume.ts`:

```ts
{
  slug: "my-app",
  title: "My App",
  subtitle: "Short category line",
  description: "One-sentence card summary.",
  overview: "Longer paragraph shown in the details dialog.",
  features: ["Feature one", "Feature two"],
  tech: ["Flutter", "Dart"],      // leave [] to hide the tech tags
  mockup: "chat",                 // "chat" | "community" | "marketplace" | "finance"
  accent: "teal",                 // "teal" | "cyan" | "sky" | "emerald"
}
```

Mockups are conceptual illustrations, and the site labels them that way. To add a new mockup
style, add a screen component in `src/components/projects/ProjectMockup.tsx` and register it in `screens`.

### LinkedIn / GitHub
They are hidden until you add URLs. In `src/data/resume.ts`:

```ts
social: {
  linkedin: "https://www.linkedin.com/in/your-handle",
  github: "https://github.com/your-handle",
},
```

They then appear in the Contact section and the footer, and are added to the JSON-LD `sameAs`.

### Contact details
Edit `profile.email`, `profile.phone` (display) and `profile.phoneHref` (digits for the `tel:` link).
The contact form has no backend: it validates the input, then opens the visitor's email app with a
prefilled draft. The site never says a message was sent.

### Colors
All colors are CSS variables at the top of `src/app/globals.css`:
`:root` is the dark theme (default) and `[data-theme="light"]` is the light theme.
Every visit opens in dark mode; the Light/Dark toggle applies only to the current visit (see `src/lib/theme.ts`).
Change `--accent` / `--accent-2` to re-theme the site. Tailwind classes such as `bg-accent`
and `text-muted` map to these variables in the `@theme inline` block.

### Fonts
`src/app/layout.tsx` loads Inter (body), Sora (headings) and JetBrains Mono (labels) with `next/font`.

### SEO
Edit `src/data/site.ts` (title, description, keywords). Set `NEXT_PUBLIC_SITE_URL` to your real domain
so canonical, Open Graph, robots and sitemap URLs are absolute:

```powershell
Set-Content -Path .env.local -Value "NEXT_PUBLIC_SITE_URL=https://your-domain.com" -Encoding utf8
```

## 7. Deploy to Vercel

**Option A — Git (recommended)**
1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. Go to https://vercel.com/new and import the repository. Vercel detects Next.js automatically.
3. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` = your production URL
   (for example `https://arun-jayakumar.vercel.app`, or your custom domain).
4. Click **Deploy**. Every push to the main branch redeploys.

**Option B — Vercel CLI**

```powershell
npm i -g vercel
```

```powershell
vercel
```

```powershell
vercel --prod
```

After you add a custom domain in Vercel (Project → Settings → Domains), update
`NEXT_PUBLIC_SITE_URL` and redeploy.

## 8. Accessibility & performance notes

- Skip-to-content link, semantic landmarks, labelled sections and visible focus rings.
- Keyboard-friendly mobile menu (Escape closes it) and project dialog (focus trap, Escape, focus restored).
- `prefers-reduced-motion` turns off Framer Motion and CSS animations.
- The whole site is statically pre-rendered. The theme is applied before first paint, so the page never flashes the wrong theme.
