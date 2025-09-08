# Development Guide

This document contains technical information for developing and deploying the portfolio website.

## 🚀 Project Structure

```
moemahhouk/
├── src/
│   ├── components/
│   │   ├── Contact.astro      # Contact information section
│   │   ├── Expertise.astro    # Core expertise grid
│   │   ├── Hero.astro         # Hero/landing section
│   │   ├── Projects.astro     # Featured projects showcase
│   │   ├── TechStack.astro    # Technology stack badges
│   │   └── Writing.astro      # Blog/articles section
│   ├── layouts/
│   │   └── Layout.astro       # Base layout with navigation
│   └── pages/
│       └── index.astro        # Main page
├── dist/                      # Built static files
├── package.json              # Project dependencies
└── astro.config.mjs          # Astro configuration
```

## 🎨 Technology Stack

- **Framework**: Astro (Zero JavaScript by default)
- **Styling**: Pure CSS with custom properties
- **Deployment**: GitHub Pages via GitHub Actions
- **Build Tool**: Vite (via Astro)

## 🛠️ Development Setup

### Prerequisites
- Node.js 18.17.1 or higher
- npm

### Install dependencies
```bash
npm install
```

### Start development server
```bash
npm run dev
# Site will be available at http://localhost:4321
```

### Build for production
```bash
npm run build
# Output will be in the dist/ folder
```

### Preview production build
```bash
npm run preview
# Or use Python's built-in server:
python3 -m http.server 8000 --directory dist
```

## 📦 Deployment

### GitHub Pages Setup

This repository is configured for automatic deployment to GitHub Pages.

#### For username.github.io repository:

1. Repository must be named `MoeMahhouk.github.io`
2. Push to main branch triggers automatic deployment
3. Site will be available at `https://moemahhouk.github.io`

#### For project repository:

1. Use any repository name (e.g., `portfolio`)
2. Update `astro.config.mjs`:
   ```javascript
   export default defineConfig({
     site: 'https://moemahhouk.github.io',
     base: '/portfolio', // Add repository name
   });
   ```
3. Push to main branch triggers deployment
4. Site will be available at `https://moemahhouk.github.io/portfolio`

### Manual Deployment

The `dist/` folder contains static files that can be deployed to any hosting service:
- Netlify: Drag and drop the `dist/` folder
- Vercel: Import GitHub repository
- AWS S3: Upload `dist/` contents to S3 bucket
- Any static web server

## 🔧 Customization

### Updating Content

All content is component-based:
- **Personal Info**: Edit `src/components/Hero.astro`
- **Skills**: Update `src/components/Expertise.astro`
- **Projects**: Modify `src/components/Projects.astro`
- **Articles**: Edit `src/components/Writing.astro`
- **Technologies**: Update `src/components/TechStack.astro`
- **Contact**: Modify `src/components/Contact.astro`

### Styling

Global styles are in `src/layouts/Layout.astro`. The design uses CSS custom properties for easy theming:

```css
:root {
  --color-bg: #ffffff;
  --color-text: #1a1a1a;
  --color-primary: #0066cc;
  --color-border: #e0e0e0;
  --max-width: 1200px;
}
```

### Dark Mode

Dark mode is automatically applied based on system preferences using `@media (prefers-color-scheme: dark)`.

## 📝 GitHub Profile README

The `README.md` file in this repository serves as your GitHub profile README when the repository is named `MoeMahhouk/MoeMahhouk`. It will be displayed on your GitHub profile page.

## 🚀 GitHub Actions Workflow

The `.github/workflows/deploy.yml` file handles automatic deployment:
- Triggers on push to main branch
- Builds the Astro site
- Deploys to GitHub Pages
- No manual intervention required

## 📄 License

This is a personal portfolio website for Moe Mahhouk.
