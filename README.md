# Izanagi Faris Aslam — Personal Portfolio (`porto3`)

[![Live Website](https://img.shields.io/badge/Live-izanagifaris.my.id-0aa37b?style=flat-square)](https://www.izanagifaris.my.id/)
[![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?style=flat-square&logo=nuxt&logoColor=white)](https://nuxt.com/)
[![Vue](https://img.shields.io/badge/Vue-3-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

Personal portfolio website of **Izanagi Faris Aslam** — a Software Engineering student based in Indonesia focused on backend and full stack web development with **Laravel**, **Nuxt JS**, and **PostgreSQL**.

Built with **Nuxt 4**, custom responsive styling with light/dark theme support, interactive 3D UI components, full SEO structured data, and AI-ready Markdown/`llms.txt` generation.

🌐 **Live Site:** [https://www.izanagifaris.my.id/](https://www.izanagifaris.my.id/)

---

## Features

- **Interactive 3D Holographic Profile Card (`HoloCard`)** — Mouse and touch-responsive 3D tilt effect with dynamic specular light reflection and click-to-flip role showcase.
- **Scramble Text Animation (`ScrambleText`)** — Periodic randomized character-scramble effect on the hero greeting.
- **Light & Dark Mode** — Theme switcher in the navbar with persistent preference saved via `localStorage` and CSS custom properties.
- **Responsive 3-Column Layout** — Persistent desktop social sidebar, main content view, sticky profile card + CV download CTA, and a slide-out mobile navigation drawer powered by a custom `useBreakpoint` composable.
- **Filterable Projects Showcase** — Search projects by keyword, filter by year and category (`Web Development`, `UI/UX Design`, `AI & Machine Learning`, `3D & Interactive`, `Game Development`, `Mobile Apps`), progressive "Show More" pagination, and detail modal with GitHub & Live Demo links.
- **Certificates Showcase** — Filterable and searchable list of certifications (Google Cloud, Google Play Academy, Dicoding) with detail modal and external credential verification links.
- **Skills & Tech Stack** — Dual-direction infinite skills marquee paired with core technology cards (Nuxt JS, Laravel, PostgreSQL).
- **Direct CV Download** — One-click PDF CV download (`/cv/Izanagi-Faris-Aslam-CV.pdf`).
- **Working Contact Form** — Interactive contact form integrated with **Formspree** via Axios.
- **SEO & AI-Ready** — Configured with `@nuxtjs/seo` (Open Graph, Twitter Cards, canonical tags, `robots.txt`, `sitemap.xml`, and `Person` Schema.org JSON-LD) and `nuxt-ai-ready` (auto-generated `/llms.txt`, `/llms-full.txt`, and `.md` endpoints for LLM crawlers).

---

## Pages & Routes

| Route | File | Description |
| :--- | :--- | :--- |
| `/` | `app/pages/index.vue` | Hero introduction, availability badge, work experience timeline, recent learnings, and services offered. |
| `/projects` | `app/pages/projects.vue` | Interactive project gallery with search, year/category filtering, pagination, and detail modal. |
| `/certificate` | `app/pages/certificate.vue` | Certification showcase with search, year filtering, and credential modal. |
| `/about` | `app/pages/about.vue` | Personal background, mobile `HoloCard`, animated skills marquee, and primary tech stack. |
| `/contact` | `app/pages/contact.vue` | Contact form (Name, Email, Subject, Message) powered by Formspree. |

---

## Tech Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | [Nuxt 4](https://nuxt.com/) (`^4.4.8`) |
| **UI Library** | [Vue 3](https://vuejs.org/) (`^3.5.39`) & Vue Router (`^5.1.0`) |
| **Language** | TypeScript |
| **Styling & Fonts** | Custom CSS (`default.css`), CSS variables (Light/Dark), self-hosted `JetBrains Mono` & `Source Code Pro` |
| **SEO** | [`@nuxtjs/seo`](https://nuxtseo.com/) (Schema.org, Sitemap, Robots, OG Meta) |
| **AI Discoverability** | [`nuxt-ai-ready`](https://github.com/harlan-zw/nuxt-ai-ready) (`llms.txt` & Markdown endpoints) |
| **Form Handling** | [Axios](https://axios-http.com/) + [Formspree](https://formspree.io/) |

---

## Project Structure

```text
porto3/
├── app/
│   ├── assets/
│   │   ├── css/
│   │   │   └── default.css          # Global styles, theme variables, grid & component utilities
│   │   └── fonts/                   # Local JetBrains Mono, SF Pro Text & Source Code Pro fonts
│   ├── components/
│   │   ├── CertificateCard.vue      # Certificate grid item
│   │   ├── CertificateModal.vue     # Teleported certificate detail modal
│   │   ├── Footer.vue               # Copyright footer
│   │   ├── HoloCard.vue             # Interactive 3D tilt & flip holographic card
│   │   ├── LoadingScreen.vue        # Multi-language greeting splash component
│   │   ├── NavBar.vue               # Desktop navbar, mobile drawer & theme toggle
│   │   ├── ProjectCard.vue          # Project grid item
│   │   ├── ProjectFilter.vue        # Category filter component
│   │   ├── ProjectModal.vue         # Teleported project detail modal
│   │   ├── ScrambleText.vue         # Character scramble text effect
│   │   └── SocialLinks.vue          # Reusable social & contact links (desktop sidebar & mobile footer)
│   ├── composables/
│   │   └── useBreakpoint.ts         # SSR-safe responsive viewport breakpoints
│   ├── pages/
│   │   ├── index.vue                # Home page
│   │   ├── about.vue                # About & skills page
│   │   ├── projects.vue             # Projects showcase page
│   │   ├── certificate.vue          # Certificates showcase page
│   │   └── contact.vue              # Contact form page
│   └── app.vue                      # Root layout, SEO defaults, sidebars & CV download
├── public/
│   ├── cv/                          # Downloadable PDF CV
│   ├── img/                         # Profile photo, icons, project & certificate thumbnails
│   ├── aud/                         # Audio assets
│   ├── vidimg/                      # Media assets
│   └── favicon.ico
├── nuxt.config.ts                   # Nuxt, SEO, Schema.org, prerender & AI-ready config
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ or v20+ recommended)
- **npm** (or `pnpm`, `yarn`, `bun`)

### Installation

```bash
# Clone the repository
git clone https://github.com/Izanagi05/porto3.git
cd porto3

# Install dependencies
npm install
```

### Development

Start the local development server at `http://localhost:3000`:

```bash
npm run dev
```

### Production Build & Static Generation

```bash
# Build for production (SSR/Nitro)
npm run build

# Generate a static prerendered build (includes llms.txt & .md routes)
npm run generate

# Locally preview the production build
npm run preview
```

---

## Customization

To adapt this portfolio with updated content:

- **Site URL, SEO & Schema.org Identity** — Edit `nuxt.config.ts` and `app/app.vue`.
- **Profile Card & Social Links** — Update props on `<HoloCard />` in `app/app.vue` (and `app/pages/about.vue`), and edit social/contact links in `app/components/SocialLinks.vue`.
- **CV File** — Replace `public/cv/Izanagi-Faris-Aslam-CV.pdf` and update the path in `app/app.vue` if renamed.
- **Work Experience, Recent Learnings & Services** — Edit the data arrays in `app/pages/index.vue`.
- **Projects** — Add or edit entries in the `projects` array inside `app/pages/projects.vue` and place thumbnails in `public/img/prj/`.
- **Certificates** — Add or edit entries in the `certificates` array inside `app/pages/certificate.vue` and place images in `public/img/certif/`.
- **Skills & Tech Stack** — Update `specialized` and `techStacks` in `app/pages/about.vue`.
- **Contact Form Endpoint** — Update the Formspree endpoint URL in `app/pages/contact.vue`.

---

## Connect

- **Website:** [izanagifaris.my.id](https://www.izanagifaris.my.id/)
- **GitHub:** [@Izanagi05](https://github.com/Izanagi05)
- **LinkedIn:** [Izanagi Faris Aslam](https://id.linkedin.com/in/izanagi-faris-aslam-2b81842a2)
- **Instagram:** [@zaa.frsslm](https://www.instagram.com/zaa.frsslm)
- **Email:** [izanagifarisaslam5@gmail.com](mailto:izanagifarisaslam5@gmail.com)
