import { toString } from "mdast-util-to-string"
import remarkParse from "remark-parse"
import remarkSmartypants from "remark-smartypants"
import { unified } from "unified"

const parser = unified().use(remarkParse).use(remarkSmartypants)

export function excerpt(body: string | undefined, length = 140): string {
  if (body === undefined)
    throw new Error("Cannot create an excerpt without Markdown content")
  const tree = parser.parse(body)
  parser.runSync(tree)
  const text = tree.children
    .map((node) => toString(node, { includeHtml: false }))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim()
  if (text.length <= length) return text
  const truncated = text.slice(0, length + 1)
  const end = truncated.lastIndexOf(" ")
  return `${truncated.slice(0, end > 0 ? end : length)}…`
}

export function formatDate(date: Date, withWeekday = false): string {
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "2-digit",
    year: "numeric",
    ...(withWeekday ? { weekday: "long" } : {}),
  }).format(date)
  if (!withWeekday) return formatted
  const [weekday, monthDay, year] = formatted.split(", ")
  const [month, day] = monthDay.split(" ")
  return `${weekday}, ${day} ${month}, ${year}`
}

export function sortedPosts<T extends { data: { date: Date } }>(
  posts: T[]
): T[] {
  return [...posts].sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  )
}
