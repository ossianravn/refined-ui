// @ts-check
import { existsSync, utimesSync } from "node:fs"
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import tailwindcss from "@tailwindcss/vite"

/**
 * Dev only. The watcher reports a new file as added, and Tailwind's class scanner only reacts to changes,
 * so classes used in a new file are missing until it is edited again. Touching the new file turns the add
 * into a change.
 */
const touchNewFiles = {
  name: "refined:touch-new-files",
  apply: /** @type {const} */ ("serve"),
  /** @param {{ watcher: { on(event: "add", listener: (file: string) => void): unknown } }} server */
  configureServer(server) {
    server.watcher.on("add", (file) => {
      if (!/[\\/]src[\\/].+\.(tsx?|astro|css)$/u.test(file)) return
      setTimeout(() => {
        const now = new Date()
        if (existsSync(file)) utimesSync(file, now, now)
      }, 100)
    })
  },
}

export default defineConfig({
  site: process.env.SITE_URL || "http://127.0.0.1:4801",
  // Project ports rather than Astro's defaults (4321 and 4322), so Refined never collides with another project.
  server: ({ command }) => ({
    host: "127.0.0.1",
    port: command === "preview" ? 4802 : 4801,
  }),
  trailingSlash: "never",
  build: { format: "directory" },
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss(), touchNewFiles] },
})
