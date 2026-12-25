# Documentation indexing
- [x] D001 Map retired installation and IAM links in static/_redirects, document 401 recovery in docs/use-your-endpoint/openai-compatible-api.md and remove the example src/pages/markdown-page.mdx. Validate generated sitemap and destinations.
- [ ] D002 Check live redirects and sitemap after Cloudflare Pages release.

## Current implementation state
Keep removed Kubernetes and knowledge bundle URLs absent. There is no equivalent current guide. Preserve the API base and retired demo behaviour on the separate application host.
D001 passed npm run build with broken links treated as errors in docusaurus.config.js. The package.json postbuild check scripts/check-discovery.mjs verified 22 distinct built pages and 6 redirect targets including the authentication section. D002 awaits merge and Cloudflare deployment.
