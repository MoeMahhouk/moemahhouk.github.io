# Moe Mahhouk - Portfolio Website

A clean, minimalist portfolio website built with Astro - featuring zero JavaScript by default for optimal performance.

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

## 🎨 Design Features

- **Zero JavaScript by default** - Pure HTML/CSS for maximum performance
- **Minimalist design** - Clean, professional appearance
- **Responsive layout** - Works on all devices
- **Dark mode support** - Automatic based on system preferences
- **Semantic HTML** - Accessible and SEO-friendly

## 🛠️ Development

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
```

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

Or use Python's built-in server:
```bash
python3 -m http.server 8000 --directory dist
```

## 📦 Deployment

### GitHub Pages (Recommended)

This project is configured for automatic deployment to GitHub Pages:

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository Settings
   - Navigate to Pages section
   - Under "Build and deployment", select "GitHub Actions" as the source
   - The workflow will automatically run when you push to the main branch

3. **Update Configuration:**
   - Edit `astro.config.mjs` to set your site URL:
     ```javascript
     site: 'https://YOUR_USERNAME.github.io',
     // If using a project site (not user/org site), add:
     // base: '/YOUR_REPOSITORY_NAME',
     ```

4. **Your site will be available at:**
   - User/Organization site: `https://YOUR_USERNAME.github.io/`
   - Project site: `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/`

### Other Hosting Options

The `dist/` folder contains all static files ready for deployment to:
- Netlify
- Vercel
- AWS S3
- Any static web server

Simply upload the contents of the `dist/` folder to your hosting provider.

## 🎯 Key Sections

1. **Hero** - Introduction with name, title, and key affiliations
2. **Expertise** - Six core competency areas
3. **Projects** - Featured work including BuilderNet, SGXoMeter, and more
4. **Writing** - Technical articles and thought leadership
5. **Tech Stack** - Technologies and tools
6. **Contact** - Email, phone, LinkedIn, and GitHub

## 🔧 Customization

All content is component-based and easy to modify:
- Edit components in `src/components/` to update content
- Modify styles in `src/layouts/Layout.astro` for global styling
- Update colors and spacing using CSS custom properties

## 📄 License

This project is a personal portfolio website for Moe Mahhouk.
