# Documentation indexing
- [x] D001 Map retired installation and IAM links in static/_redirects, document 401 recovery in docs/use-your-endpoint/openai-compatible-api.md and remove the example src/pages/markdown-page.mdx. Validate generated sitemap and destinations.
- [x] D002 Check live redirects and sitemap after Cloudflare Pages release.

## Current implementation state
Keep removed Kubernetes and knowledge bundle URLs absent. There is no equivalent current guide. Preserve the API base and retired demo behaviour on the separate application host.
D001 passed npm run build with broken links treated as errors in docusaurus.config.js. The package.json postbuild check scripts/check-discovery.mjs verified 22 distinct built pages and 6 redirect targets including the authentication section. D002 verified all six production 301 destinations and a 200 XML sitemap after PR #3 merged.

- [x] D003 Refresh introduction/how-it-works, deploy-a-model/routing-pool and the linked use-your-endpoint/openai-compatible-api under docs. Verify descriptions, links and sitemap with npm run build.
- [ ] D004 Verify updated guides after production release and Google recrawl.
D003 passed npm run build with 22 sitemap entries and six redirects. Both report 10 guides include distinct descriptions in generated HTML. D004 awaits release.
