/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

// Under vitest import.meta.env.BASE_URL defaults to "/"; set it to match
// the base in astro.config.mjs.
export default getViteConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    env: { BASE_URL: "/website/" },
  },
});
