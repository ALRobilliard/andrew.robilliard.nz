const assert = require("node:assert/strict")
const test = require("node:test")
const { createPages } = require("../gatsby-node")

test("creates every Markdown page without a query limit", async () => {
  const edges = Array.from({ length: 1001 }, (_, index) => ({
    node: {
      fields: { slug: `/post-${index}/` },
      frontmatter: { title: `Post ${index}`, type: "blog", template: "blogpost" },
    },
  }))
  const pages = []
  await createPages({
    graphql: async query => {
      assert.doesNotMatch(query, /\blimit\s*:/)
      return { data: { allMarkdownRemark: { edges } } }
    },
    actions: { createPage: page => pages.push(page) },
  })

  assert.equal(pages.length, 1001)
  assert.equal(pages[1000].path, "/post-1000/")
  assert.equal(pages[0].context.next, null)
  assert.equal(pages[1000].context.previous, null)
})

