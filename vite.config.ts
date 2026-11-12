import adapter from "@sveltejs/adapter-static";
import { enhancedImages } from "@sveltejs/enhanced-img";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), enhancedImages(), sveltekit({ adapter: adapter({ fallback: "404.html" }), inlineStyleThreshold: 100_000 })],
  server: {
    allowedHosts: ["clozet"],
    watch: { ignored: ["**/tests/output/**"] },
  },
});
