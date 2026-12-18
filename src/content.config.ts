import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const generateId = ({ entry }: { entry: string }) =>
  entry
    .replace(/(^|\/)index\.md$/, "")
    .replace(/\.md$/, "")
    .replace(/\/$/, "")

const pages = defineCollection({
  loader: glob({ base: "./content/pages", pattern: "**/*.md", generateId }),
  schema: z.object({
    title: z.string(),
    template: z.literal("page"),
    description: z.string().optional(),
  }),
})

const posts = defineCollection({
  loader: glob({ base: "./content/posts", pattern: "**/*.md", generateId }),
  schema: z.object({
    title: z.string(),
    template: z.enum(["blogpost", "project"]),
    date: z.coerce.date(),
    type: z.string(),
    icon: z.string().optional(),
    description: z.string().optional(),
    link: z.url().optional(),
    projectIcons: z
      .array(
        z.object({
          name: z.string(),
          cssClass: z.string(),
        })
      )
      .optional(),
  }),
})

export const collections = { pages, posts }
