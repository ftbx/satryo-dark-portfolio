# Satryo — Dark Developer Portfolio

Personal branding and project portfolio built with React, Vite, Tailwind CSS v4, and Lucide React.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist/` folder.

## Before publishing

Update these placeholders in `src/App.jsx`:
- `your-email@example.com`
- `https://github.com/your-username`
- `https://linkedin.com/in/your-username`

Also review your profile, skills, project descriptions, and project status so the portfolio accurately reflects your work.

## Deploy

### Vercel
1. Push this project to a GitHub repository.
2. Import that repository in Vercel.
3. Use `npm run build` as the build command.
4. Use `dist` as the output directory.
5. Deploy.

### Cloudflare Pages
1. Push this project to GitHub.
2. Create a Pages project and connect the repository.
3. Set build command to `npm run build`.
4. Set build output directory to `dist`.
5. Deploy.
