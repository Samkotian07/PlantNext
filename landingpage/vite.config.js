import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { attachWaitlist } from "./server.js";

export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    {
      name: "waitlist",
      configureServer: attachWaitlist,
      configurePreviewServer: attachWaitlist,
    },
  ],
  server: {
    fs: { deny: ["**/*.sqlite*", "**/.env*", "**/*.{crt,pem}", "**/.git/**"] },
  },
});
