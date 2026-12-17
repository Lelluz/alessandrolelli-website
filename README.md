<div align="center">

# Alessandro Lelli

Personal portfolio · Frontend development, work experience and selected projects

[**Visit the portfolio ↗**](https://lelluz.github.io/alessandrolelli-website/) &nbsp; · &nbsp; [Résumé in English](public/resume_en.pdf) &nbsp; · &nbsp; [CV in italiano](public/resume_it.pdf)

[![GitHub Pages deployment](https://github.com/Lelluz/alessandrolelli-website/actions/workflows/pages.yml/badge.svg?branch=master)](https://github.com/Lelluz/alessandrolelli-website/actions/workflows/pages.yml)
![Nuxt 4](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)

[![Alessandro Lelli’s portfolio with a jazz cat working at a laptop](docs/portfolio.jpg)](https://lelluz.github.io/alessandrolelli-website/)

</div>

A single-page portfolio built with Vue, Nuxt and TypeScript. It brings together my work in e-commerce, browser extensions and Photoshop plugins. Nuxt generates static HTML for GitHub Pages, so the content and links work even without JavaScript.

## Run locally

Use **Node.js 24.15+** on the 24.x line and **Yarn Classic 1.22.22**.

```sh
git clone https://github.com/Lelluz/alessandrolelli-website.git
cd alessandrolelli-website
yarn install --frozen-lockfile
yarn dev
```

Open [localhost:3000](http://localhost:3000). No environment variables are required.

| Command | Purpose |
| --- | --- |
| `yarn typecheck` | Check TypeScript and Vue templates |
| `yarn generate` | Generate the static site in `.output/public/` |
| `yarn build` | Build the Nuxt application for a Node server |
| `yarn preview` | Preview the latest production build locally |

## Update the portfolio

| To change | Edit |
| --- | --- |
| Bio, work history and projects | [`app/assets/data.json`](app/assets/data.json) |
| Project thumbnails | Add a WebP to [`public/images/`](public/images/) and set the matching `imageName` |
| Illustration and animated details | [`JazzCat.vue`](app/components/JazzCat.vue) and [`jazz-cat.webp`](app/assets/jazz-cat.webp) |
| Jukebox | [`JazzPlayer.vue`](app/components/JazzPlayer.vue) controls the animated record and station selector. Edit the presets in [`useJukebox.ts`](app/composables/useJukebox.ts). |
| Résumés | Replace [`resume_en.pdf`](public/resume_en.pdf) or [`resume_it.pdf`](public/resume_it.pdf) |
| Social profiles | [`SocialLinks.vue`](app/components/SocialLinks.vue) |
| Layout and styles | [`app.vue`](app/app.vue) and [`main.css`](app/assets/main.css) |

## Listen to the jukebox

Press **Play** to tune in to [Radio Swiss Jazz](https://www.radioswissjazz.ch/en/reception/internet) or the last station you chose on this page. Open **Jukebox** to browse the eight live stations, including seven [Crooner Radio channels](https://www.croonerradio.fr/ecouter-crooner-radio-sur-internet/) (Swing, Frank Sinatra, Dean Martin, Italiano, Michael Bublé, Lounge and Movies). The list scrolls independently and shows up to five stations at a time.

Playback starts only on request. A single HTML audio element connects directly to the chosen station without an iframe. Closing the panel keeps the music playing. **Stop** disconnects the stream. If a station fails or takes over ten seconds to start, the player lets you retry or choose another station.

## Deploy to GitHub Pages

Set **Settings → Pages → Source** to **GitHub Actions**. Each push to `master` runs the [Pages workflow](.github/workflows/pages.yml). It installs the locked dependencies, checks types, reads the Pages base path and publishes `.output/public/`. Changes on `develop` go live once merged into `master`.

For a manual deployment, open [Deploy Nuxt to GitHub Pages](https://github.com/Lelluz/alessandrolelli-website/actions/workflows/pages.yml), select **Run workflow** and choose `master`.

<details>
<summary>Optional Google Tag Manager setup</summary>

Set the repository Actions variable `PUBLIC_GTM_CONTAINER_ID` to a public container ID such as `GTM-XXXXXXX` before generating the site. For local testing, copy [`.env.example`](.env.example) to `.env` and set the same variable. Leave it empty to omit Tag Manager.

</details>

<details>
<summary>Maintaining the lockfile</summary>

Two scoped Yarn resolutions keep `minimatch` and `tar` up to date in the build tools. Revisit them when upgrading `readdir-glob` or `@mapbox/node-pre-gyp`. The `tar` override is limited to Nuxt’s file tracer, which only looks up native binaries. The standalone `node-pre-gyp` packaging commands use an older archive API.

</details>

---

All fonts are served locally. Inter, IBM Plex Mono and Yellowtail come from [Fontsource](https://fontsource.org/). The [Fraunces files](app/assets/fonts/) are static instances of Fontsource’s Latin variable fonts (v5.3.2), generated with FontTools at optical size 86 and weights 580 (upright) and 540 (italic). The original portfolio layout was inspired by [Brittany Chiang](https://brittanychiang.com/).
