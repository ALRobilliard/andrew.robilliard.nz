/**
 * @param {import("astro:content").CollectionEntry<"posts">[]} posts
 */
export function postPaths(posts) {
  const sorted = [...posts].sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  )
  return sorted.map((entry, index) => ({
    params: { slug: entry.id },
    props: { entry, previous: sorted[index + 1], next: sorted[index - 1] },
  }))
}
