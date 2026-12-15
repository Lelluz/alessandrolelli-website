# Alessandro Lelli's portfolio

## GitHub Pages

Each push to `master` runs the [Pages workflow](.github/workflows/pages.yml).
It runs `yarn generate` and deploys `.output/public`. Changes on `develop`
go live when merged into `master`. To redeploy manually, open **Actions →
Deploy Nuxt to GitHub Pages → Run workflow** and select `master`.

In **Settings → Pages**, keep **Source** set to **GitHub Actions**.
The workflow reads the site's base path from Pages. To enable Google Tag
Manager, set the optional Actions variable `PUBLIC_GTM_CONTAINER_ID` before
building. Its value is public in the generated site.

Look at the [Nuxt 3 documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install the dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm run dev

# yarn
yarn dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm run build

# yarn
yarn build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm run preview

# yarn
yarn preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
