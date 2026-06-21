import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    server: {
      allowedHosts: true,
      host: true,
    },
  },

  tanstackStart: {
    server: {
      entry: "server"
    }
  },
  
  nitro: {
    preset: "vercel"
  }
});