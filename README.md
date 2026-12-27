# Property.fun

The website for [property.fun](https://property.fun), currently a coming-soon page.

Built with Next.js (App Router), TypeScript and Tailwind CSS, and exported as a static site for GitHub Pages.

## Development

```sh
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in out/
npm run update-prices   # latest house prices for the Higher or Lower game
```

- `src/app/page.tsx`: the page
- `src/games/higher-or-lower/`: the Higher or Lower game, served at `/higher-or-lower/`
- `src/games/auctioneer/`: the Who Wants to Be an Auctioneer? game, served at `/who-wants-to-be-an-auctioneer/`. Its questions are in `questions.ts`
- `src/app/terms`, `privacy`, `contact`: the information pages. Update the privacy page before collecting any new data
- `src/components/scene.tsx`: the landscape behind the logo
- `src/app/globals.css`: brand colours, type sizes and animations
- `src/config.ts`: site name, description and links

## Deployment

Pushing to `main` builds and deploys through `.github/workflows/deploy.yml`. In Settings > Pages, the source must be set to **GitHub Actions**.

The site is static, so features that need a server (API routes, server actions, cookies) are not available on this hosting.

House prices come from the UK House Price Index (HM Land Registry, Open Government Licence v3.0), which is updated monthly.

The font is Fredoka, self-hosted under the SIL Open Font License (`src/app/fonts/LICENSE.txt`).

## License

The code is open source under the [GNU AGPL v3.0](LICENSE), with additional terms on credit and naming. The Property.fun name and logo are not included. See [LICENSING.md](LICENSING.md) for what applies to the artwork, house prices and font, and for contributing.
