# Joel Boaz D — Portfolio

Personal portfolio website built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features

- Responsive across Widescreen (`≥2400px`), Desktop, Laptop (`≤1366px`), Tablet Landscape (`≤1200px`), Tablet Portrait (`≤1024px`), **Astra Tablet (`≤921px`)**, Mobile Landscape (`≤880px`), Mobile Portrait (`≤767px`), and **Astra Mobile (`≤544px`)**
- Animated project filtering (`All Projects`, `WordPress`, `Web & Mobile Apps`) with live project count
- Optimized local website preview screenshots in `public/previews/` with multi-stage fallback
- Resume preview modal with Escape key close, scroll lock, and clean `@media print` PDF output
- WhatsApp hire button, copy-email clipboard action with toast feedback, scrollspy navbar, and back-to-top button
- Static export enabled (`output: 'export'`) — ready for **GitHub Pages**, **Vercel**, **Netlify**, or **cPanel**

## Local Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Static export to ./out
```

## Deploy to GitHub Pages (Automatic)

1. Push this folder to a GitHub repository on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio upload"
   git branch -M main
   git remote add origin https://github.com/joelboazd/<YOUR-REPO-NAME>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes `./out` automatically (handling `basePath` automatically whether you use `joelboazd.github.io` or a project repo).

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository at [vercel.com](https://vercel.com) and click **Deploy**.
3. No extra configuration required.

## Deploy to cPanel / Shared Hosting

1. Run `npm run build`.
2. Upload the contents of the generated `out/` folder into your hosting `public_html/` directory.
