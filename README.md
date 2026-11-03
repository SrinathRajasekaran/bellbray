# ⚡ Modern Developer & Designer Portfolio

A sleek, ultra-fast, and responsive portfolio website built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**.

Designed for effortless customization, high Lighthouse scores, and 1-click deployments to **Vercel**, **Netlify**, or **GitHub Pages**.

---

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 8](https://vite.dev/) (Sub-second HMR & optimized production bundling)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/) + Custom SVG Brand Icons
- **Fonts**: Plus Jakarta Sans & JetBrains Mono

---

## 💡 Why Vite + React for Portfolios?

| Metric / Feature | Vite + React (Static SPA) | Next.js (SSR / Fullstack) |
| :--- | :--- | :--- |
| **Hosting Cost** | **100% Free** on Edge CDNs | Free tier, but requires Node/Edge compute |
| **Cold Starts** | **0ms** (Instant static files) | Potential serverless cold starts |
| **Build & Dev Speed**| Ultra-fast (< 2s builds) | Heavier webpack/Turbopack overhead |
| **Deployment Simplicity** | Drag-and-drop `dist` anywhere | Needs SSR/Node-compatible platform |
| **Maintenance** | Zero backend maintenance | Framework migration/server patching |

---

## 🛠️ Project Structure

```text
bellbray/
├── public/                 # Static assets (favicons, resume.pdf)
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── icons/          # Custom SVG Brand Icons (GitHub, LinkedIn, X)
│   │   ├── About.tsx       # Bio, values, and profile highlight
│   │   ├── Contact.tsx     # Contact details & interactive message form
│   │   ├── Experience.tsx  # Interactive career timeline
│   │   ├── Footer.tsx      # Footer, quick links, back-to-top
│   │   ├── Hero.tsx        # Eye-catching hero section with CTAs
│   │   ├── Navbar.tsx      # Glassmorphic responsive header
│   │   ├── Projects.tsx    # Filterable project showcase cards
│   │   └── Skills.tsx      # Categorized skill badges
│   ├── data/
│   │   └── portfolioData.ts # 👈 EDIT ALL YOUR PORTFOLIO CONTENT HERE
│   ├── types/              # TypeScript types & interfaces
│   ├── App.tsx             # Root layout component
│   ├── index.css           # Global Tailwind CSS imports
│   └── main.tsx            # Application entry point
├── .github/workflows/      # Automated GitHub Pages CI/CD workflow
├── netlify.toml            # Netlify deployment configuration
├── vercel.json             # Vercel deployment configuration
├── package.json
└── vite.config.ts
```

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```
Creates an optimized production bundle in the `dist/` directory.

### 4. Preview Production Build Locally
```bash
npm run preview
```

---

## 📝 How to Customize Your Content

All data (name, bio, skills, projects, work experience, social links) is centralized in:
📁 **[`src/data/portfolioData.ts`](./src/data/portfolioData.ts)**

Just update the fields in `portfolioData`:
- `personal`: Name, role, tagline, bio, location, email, and social links.
- `skills`: Grouped by category with skill level tags.
- `projects`: Title, description, tags, preview images, live URLs, and GitHub links.
- `experiences`: Roles, companies, dates, achievements, and tech stacks.

---

## 🌐 Easy Deployment Options

### Option 1: Vercel (Recommended — 1 Click)
1. Push your project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your repository. Vercel automatically detects Vite!
4. Click **Deploy**. Done!

### Option 2: Netlify
1. Connect your repository on [netlify.com](https://netlify.com).
2. The included `netlify.toml` file will automatically configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Click **Deploy Site**.

### Option 3: GitHub Pages (Free via GitHub Actions)
1. Push your code to GitHub.
2. In your GitHub repository:
   - Go to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, choose **GitHub Actions**.
3. The workflow located in `.github/workflows/deploy.yml` will automatically build and deploy your site on every push!
