import React from "react"
import { graphql } from "gatsby"
import { rhythm } from "../utils/typography"
import Layout from "../components/layout"
import SEO from "../components/seo"
import BioSml from "../components/bio-sml"

interface Props {
  data: {
    markdownRemark: {
      html: string
      excerpt: string
      frontmatter: {
        title: string
        description: string | null
      }
    }
  }
}

const PageTemplate = ({ data }: Props) => {
  const page = data.markdownRemark

  return (
    <Layout>
      <SEO
        title={page.frontmatter.title}
        description={page.frontmatter.description || page.excerpt}
        lang="en"
      />
      <article>
        <h1
          style={{
            marginTop: rhythm(1),
          }}
        >
          {page.frontmatter.title}
        </h1>
        <section dangerouslySetInnerHTML={{ __html: page.html }} />
        <hr
          style={{
            marginBottom: rhythm(1),
          }}
        />
        <footer>
          <BioSml />
        </footer>
      </article>
    </Layout>
  )
}

export default PageTemplate

export const pageQuery = graphql`
  query PageBySlug($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      id
      excerpt(pruneLength: 160)
      html
      frontmatter {
        title
        description
        type
      }
    }
  }
`
