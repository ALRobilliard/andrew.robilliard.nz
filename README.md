# andrewrobilliard.com

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
![Continuous Deployment](https://github.com/ALRobilliard/andrewrobilliard.com/workflows/Continuous%20Deployment/badge.svg)

My portfolio website. Built using Gatsby, React, and TypeScript. Deployed to AWS.

## Development

Use Node.js 22, then run `npm ci`, `npm run type-check`, `npm test`, and
`npm run build`. Pull requests run these checks in GitHub Actions.

Markdown in `content/` is trusted, reviewed repository content: Gatsby renders
its HTML directly, including any raw HTML in the source. Do not ingest
untrusted Markdown without adding an appropriate sanitization policy.

## Deployment

Pushes to `master` build and deploy to S3 using GitHub OIDC and the
`AWS_ROLE_ARN` repository variable. The role must trust this repository's
`master` branch and have access to the site bucket. The workflow uploads new
files before deleting obsolete ones, retaining `CNAME` and `keybase.txt`.
Deployment is not atomic; readers can see a mix of versions during upload.

Universal Analytics has been removed. No analytics replacement is configured.
The Gatsby dependency tree still has npm audit advisories for which compatible
fixes are not all available. Review `npm audit` regularly and avoid processing
untrusted content or exposing the Gatsby development server publicly.

## Author

- [Andrew Robilliard](https://andrewrobilliard.com)

## License

This project is open source and available under the [MIT License](LICENSE).
