import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { attachContact } from "./server.js";

export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    {
      name: "contact",
      configureServer: attachContact,
      configurePreviewServer: attachContact,
    },
  ],
  server: {
    fs: { deny: ["**/*.sqlite*", "**/.env*", "**/*.{crt,pem}", "**/.git/**"] },
  },
});
