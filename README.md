# Satryo — Developer Portfolio

Personal portfolio website built with React, Vite, Tailwind CSS, Lucide icons, and GSAP (`@gsap/react`, ScrollTrigger, ScrollToPlugin, SplitText, ScrambleTextPlugin, DrawSVGPlugin, Flip).

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for production

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy to GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Push the project to the `main` branch.
2. Open the repository on GitHub.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open the **Actions** tab and confirm that **Deploy portfolio to GitHub Pages** completes successfully.

The site will be published at:

`https://ftbx.github.io/satryo-dark-portfolio/`

The Vite base path is configured automatically for GitHub Actions. Local development continues to use `/`.

## Before publishing

Review the project descriptions and progress labels so they reflect the latest state of your work. The portfolio currently links to the GitHub profile `ftbx` and this repository. Add an email or other social links only when you are ready to make them public.


## Update the existing GitHub repository (Windows PowerShell)

After extracting this update into your existing project folder and replacing the matching files:

```powershell
cd D:\wkq\satryo-dark-portfolio
npm install
npm run dev
git status
git add .
git commit -m "Improve portfolio and configure GitHub Pages"
git push origin main
```

The `.git` directory in your existing project should remain in place. Do not replace it with a different repository history.
