import { defineConfig } from "astro/config"
import { copyFile, mkdir } from "node:fs/promises"

export default defineConfig({
  site: "https://andrewrobilliard.com",
  publicDir: "./static",
  trailingSlash: "always",
  integrations: [
    {
      name: "legacy-404-route",
      hooks: {
        "astro:build:done": async ({ dir }) => {
          await mkdir(new URL("./404/", dir), { recursive: true })
          await copyFile(
            new URL("./404.html", dir),
            new URL("./404/index.html", dir)
          )
        },
      },
    },
  ],
})
