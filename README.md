# International Internship Program — Cambodia 2027

**Politeknik Negeri Padang × GANJAYA Cambodia**

Modern React 19 + TypeScript + Vite landing page for the Politeknik Negeri Padang international internship program in Cambodia (`January 2027` cohort, `67` participants, fully funded).

---

## Project Structure

```text
├── .env.example                                  # Documents VITE_REGISTRATION_URL
├── .github/workflows/ci.yml                      # GitHub Actions CI (typecheck + production build)
├── .gitignore                                    # Ignores node_modules, dist, .env*, .vercel
├── DESIGN.md                                     # Documented visual system & tokens
├── Flyer Internship Kamboja 2027 – Politeknik Negeri Padang.html  # Printable A4 program flyer
├── index.html                                    # Vite entrypoint, Open Graph & Twitter metadata
├── Landing Page – Internship Cambodia 2027.html  # Preserved original HTML prototype (reference)
├── package.json                                  # Scripts & dependencies
├── tsconfig.json                                 # TypeScript project references
├── vercel.json                                   # Vercel Vite preset + SPA rewrite configuration
├── vite.config.ts                                # Vite configuration
├── public/
│   ├── favicon.svg                               # Bespoke PNP × Cambodia crest icon
│   ├── images/
│   │   └── leoman-twijaya.png                    # Contact person profile portrait
│   ├── logos/
│   │   ├── ganjaya-logo.png                      # GANJAYA partner logo
│   │   └── pnp-logo.png                          # Politeknik Negeri Padang logo
│   ├── manifest.webmanifest                      # Web app manifest
│   └── og-image.svg                              # Social preview card image
└── src/
    ├── config/program.ts                         # Single source of truth for copy & registration URL
    ├── styles/                                   # Modular CSS (tokens, global, header, hero, sections, modal)
    └── components/                               # Modular sections, bespoke SVGs, & modal
```

---

## Local Development

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Type-check and build the production bundle (`dist/`):

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Configuring the Registration Link (`REGISTER HERE`)

`REGISTER HERE` is configured to open the official Google Form (`https://forms.gle/JZfeKGYF1fQf1PcA8`) via `DEFAULT_REGISTRATION_URL` in `src/config/program.ts`.

To override **REGISTER HERE** with a different form URL without editing source files:

1. **Via Environment Variable (Recommended for Vercel / Local Dev):**
   - Copy `.env.example` to `.env.local` and set:
     ```bash
     VITE_REGISTRATION_URL=https://forms.gle/your-google-form-id
     ```
   - Or add `VITE_REGISTRATION_URL` in **Vercel Project Settings → Environment Variables**.
2. **Via Source Config:**
   - Update `DEFAULT_REGISTRATION_URL` at the top of `src/config/program.ts`.

---

## Repository & Contributing

Clone this repository and create a branch or commit on `main`:

```bash
git clone https://github.com/Ferdi-89/Ganjaya.git
cd Ganjaya
npm ci
```

---

## Deploying to Vercel

`vercel.json` is preconfigured for Vite (`buildCommand: "npm run build"`, `outputDirectory: "dist"`).

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import your GitHub repository.
3. Confirm the **Framework Preset** is **Vite** (auto-detected from `vercel.json`).
4. *(Optional)* Under **Environment Variables**, add `VITE_REGISTRATION_URL` pointing to your Google Form.
5. Click **Deploy**.
