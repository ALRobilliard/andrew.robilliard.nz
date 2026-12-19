import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"
import { postPaths } from "../src/utils/routes.mjs"

const read = (path) =>
  readFile(new URL(`../dist/${path}`, import.meta.url), "utf8")

test("generates all post paths in date order without a limit", () => {
  const posts = Array.from({ length: 1001 }, (_, index) => ({
    id: `blog/post-${index}`,
    data: { date: new Date(Date.UTC(2020, 0, index + 1)) },
  }))
  const paths = postPaths(posts)
  assert.equal(paths.length, 1001)
  assert.equal(paths[0].params.slug, "blog/post-1000")
  assert.equal(paths[0].props.next, undefined)
  assert.equal(paths[1000].props.previous, undefined)
  assert.equal(paths[0].props.previous.id, "blog/post-999")
})

test("builds every existing content route, the home page and 404", async () => {
  const routes = [
    "index.html",
    "404.html",
    "404/index.html",
    "about-me/index.html",
    "contact/index.html",
    "blog/about-me/index.html",
    "blog/deploying-dotnet-core-to-heroku/index.html",
    "blog/sharepoint-documents-in-d365ce/index.html",
    "blog/sponging/index.html",
    "blog/wellington-and-makahika/index.html",
    "projects/split-wallet/index.html",
  ]
  for (const route of routes) {
    const html = await read(route)
    assert.match(html, /<html lang="en">/)
    assert.match(html, /<title>.+ \| Andrew Robilliard<\/title>/)
  }
})

test("preserves homepage ordering, project details, Markdown and navigation", async () => {
  const home = await read("index.html")
  assert.match(home, /href="#main-content">Skip to content<\/a>/)
  assert.match(home, /<h2>Writing &amp; projects<\/h2>/)
  assert.match(home, /<time datetime="/)
  const newest = home.indexOf("/blog/sharepoint-documents-in-d365ce/")
  const project = home.indexOf("/projects/split-wallet/")
  const oldest = home.indexOf("/blog/about-me/")
  assert.ok(newest >= 0 && newest < project && project < oldest)
  assert.match(home, /November 17, 2020/)
  const page = await read("about-me/index.html")
  assert.match(page, /<a href="https:\/\/walkerscott\.co\/">Walkerscott<\/a>/)
  assert.match(page, /<meta name="description" content="[^"]*Walkerscott/)
  assert.doesNotMatch(page, /<meta name="description" content="[^"]*&lt;a/)
  const post = await read("blog/deploying-dotnet-core-to-heroku/index.html")
  assert.match(post, /<pre/)
  assert.match(post, /dev-to-uploads\.s3\.amazonaws\.com/)
  const sponging = await read("blog/sponging/index.html")
  assert.match(sponging, /href="\/blog\/wellington-and-makahika\/" rel="prev"/)
  assert.doesNotMatch(sponging, /rel="next"/)
  const projectPage = await read("projects/split-wallet/index.html")
  assert.match(projectPage, /https:\/\/github\.com\/ALRobilliard\/Split/)
  assert.match(projectPage, /View source/)
  assert.doesNotMatch(projectPage, /buttons\.github\.io/)
  assert.match(projectPage, /devicon-docker-plain-wordmark/)
})

test("publishes the updated bio and profile photo", async () => {
  const home = await read("index.html")
  const about = await read("about-me/index.html")
  const post = await read("blog/sponging/index.html")
  assert.match(home, /technical lead at Walkerscott/)
  assert.match(about, /mentoring team members/)
  for (const html of [home, post]) {
    assert.match(html, /\/_astro\/japan_profile\.[^"]+\.webp/)
    assert.match(html, /alt="Andrew Robilliard"/)
  }
})

test("provides an accessible theme toggle on all page types", async () => {
  for (const route of ["index.html", "blog/sponging/index.html", "404.html"]) {
    const html = await read(route)
    assert.match(
      html,
      /class="theme-toggle"[^>]*aria-pressed="false"[^>]*hidden/
    )
    assert.match(html, /localStorage\.getItem\("theme"\)/)
  }
})

test("publishes the manifest, favicon and robots policy", async () => {
  const manifest = JSON.parse(await read("manifest.webmanifest"))
  assert.equal(manifest.icons[0].src, "/icon.png")
  assert.ok(
    (await readFile(new URL("../dist/icon.png", import.meta.url))).length > 0
  )
  assert.ok(
    (await readFile(new URL("../dist/favicon.ico", import.meta.url))).length > 0
  )
  assert.match(await read("robots.txt"), /User-agent: \*/)
})
