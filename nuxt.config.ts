import tailwindcss from '@tailwindcss/vite';

const gtmId = process.env.PUBLIC_GTM_CONTAINER_ID?.trim();

export default defineNuxtConfig({
  compatibilityDate: '2026-07-01',
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#060507' }],
      link: [
        { rel: 'icon', href: './favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: './favicon.svg' },
        { rel: 'apple-touch-icon', href: './apple-touch-icon.png' },
        { rel: 'mask-icon', href: './safari-pinned-tab.svg', color: '#fb8196' },
      ],
      ...(gtmId &&
        /^GTM-[A-Z0-9]+$/.test(gtmId) && {
          script: [
            {
              innerHTML: `(function () {
                window.dataLayer = window.dataLayer || [];
                window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
                const script = document.createElement('script');
                script.async = true;
                script.src = 'https://www.googletagmanager.com/gtm.js?id=${gtmId}';
                document.head.appendChild(script);
              })();`,
            },
          ],
          noscript: [
            {
              innerHTML: `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" hidden title="Google Tag Manager"></iframe>`,
              tagPosition: 'bodyOpen',
            },
          ],
        }),
    },
  },
  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },
});
