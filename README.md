# Property.fun

The website for [property.fun](https://property.fun), currently a coming-soon page.

Built with Next.js (App Router), TypeScript and Tailwind CSS, and exported as a static site for GitHub Pages.

## Development

```sh
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in out/
```

- `src/app/page.tsx`: the page
- `src/components/scene.tsx`: the landscape behind the logo
- `src/app/globals.css`: brand colours, type sizes and animations
- `src/config.ts`: site name, description and links

## Deployment

Pushing to `main` builds and deploys through `.github/workflows/deploy.yml`. In Settings > Pages, the source must be set to **GitHub Actions**.

The site is static, so features that need a server (API routes, server actions, cookies) are not available on this hosting.

The font is Fredoka, self-hosted under the SIL Open Font License (`src/app/fonts/LICENSE.txt`).
