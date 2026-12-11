import bun from "svelte-adapter-bun";
import cloudflare from "@sveltejs/adapter-cloudflare";

// bun is the default: the homelab image runs `bun ./build/index.js`.
// ADAPTER=cloudflare (or Workers Builds, which sets WORKERS_CI) builds for the
// Cloudflare Workers fallback in wrangler.jsonc. Keep both.
const useCloudflare =
  process.env.ADAPTER === "cloudflare" || Boolean(process.env.WORKERS_CI);

/** @type {import('@sveltejs/kit').Config} */
const config = {
  compilerOptions: {
    // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
    runes: ({ filename }) =>
      filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
  },
  kit: {
    adapter: useCloudflare ? cloudflare() : bun(),
  },
};

export default config;
