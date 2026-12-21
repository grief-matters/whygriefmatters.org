import { defineConfig, envField } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  integrations: [],
  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },
    imageService: "passthrough",
    prerenderEnvironment: "node",
  }),
  output: "static",
  env: {
    schema: {
      SANITY_STUDIO_API_VERSION: envField.string({
        context: "server",
        access: "public",
      }),
      SANITY_STUDIO_DATASET: envField.string({
        context: "server",
        access: "public",
      }),
      SANITY_STUDIO_PROJECT_ID: envField.string({
        context: "server",
        access: "public",
      }),
      SANITY_AUTH_TOKEN: envField.string({
        context: "server",
        access: "secret",
      }),
      RESEND_API_KEY: envField.string({
        context: "server",
        access: "secret",
      }),
      RESEND_FROM_ADDRESS: envField.string({
        context: "server",
        access: "public",
      }),
      RESEND_TO_ADDRESS: envField.string({
        context: "server",
        access: "public",
      }),
    },
  },
});
