/**
 * Avoid eager env validation during the framework config phase.
 * Some hosts only inject the required runtime secrets after `next.config`
 * has been evaluated, so importing `src/env.mjs` here can fail the build
 * before Next.js even starts bundling the app.
 */

/** @type {import("next").NextConfig} */
const config = {
  reactStrictMode: true,

  /**
   * If you are using `appDir` then you must comment the below `i18n` config out.
   *
   * @see https://github.com/vercel/next.js/issues/41980
   */
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
  },
  images: {
    domains: ["firebasestorage.googleapis.com", "lh3.googleusercontent.com"],
  },
};

export default config;
