# andrewrobilliard.com

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
![Continuous Deployment](https://github.com/ALRobilliard/andrewrobilliard.com/workflows/Continuous%20Deployment/badge.svg)

My portfolio website. Built using Astro, Markdown, and TypeScript. Deployed to AWS.

## Development

Use Node.js 24, then run `npm ci`, `npm run type-check`,
`npm run build`, and `npm test`. The tests check the generated site in `dist/`.
Use `npm run develop` for local development and `npm run serve` to preview a
production build. Pull requests run the checks in GitHub Actions.

The site follows the system light/dark setting until the visitor uses the
dark mode toggle; their choice is then stored in the browser.

Markdown in `content/` is trusted, reviewed repository content: Astro renders
its HTML directly, including any raw HTML in the source. Do not ingest
untrusted Markdown without adding an appropriate sanitization policy.
Content in `content/pages/` is published at the corresponding root path;
content in `content/posts/` retains its directory path (for example,
`blog/example/index.md` becomes `/blog/example/`). Static assets are in
`static/`, and Astro writes its build to `dist/`.

## Deployment

Pushes to `main` build and deploy to S3 using GitHub OIDC and the
`AWS_ROLE_ARN` repository variable. The role must trust this repository's
`main` branch and have access to the site bucket. The workflow uploads new
files before deleting obsolete ones, retaining `CNAME` and `keybase.txt`.
Deployment is not atomic; readers can see a mix of versions during upload.

Universal Analytics has been removed. No analytics replacement is configured.
Review `npm audit` regularly and avoid processing untrusted content or exposing
the development server publicly. Astro currently includes moderate advisories
through its SVG optimization dependencies; no compatible upstream fix is
available yet.

## Author

- [Andrew Robilliard](https://andrewrobilliard.com)

## License

This project is open source and available under the [MIT License](LICENSE).
