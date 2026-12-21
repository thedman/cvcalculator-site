# Federal guide Canadian-context clarification

Date: December 21, 2026 (America/Toronto).

Owner authorized the wording clarification and subsequent commit/push. Based on production baseline `8d8e33b89f88df8418d7045c875c38ad84103c60`.

## Change

- Lead the title, H1, social titles, schema headline and breadcrumb with Canadian federal context.
- Explicitly identify Canada's federal Public Service Pension Plan for civilian employees in the opening paragraph.
- Label the homepage discovery link Canadian Federal Public Service; preserve its URL and analytics attributes.
- Set visible update date, Article dateModified and Federal sitemap lastmod to December 21, 2026. Preserve original publication date August 13, 2026 and the December 20 primary-source review date.
- Include the updated JSON-LD CSP hash; executable scripts and security controls are unchanged.

## Validation and limits

Scoped diff and whitespace checks, JSON-LD parsing, sitemap XML parsing, unchanged canonical/indexability, unchanged article link destinations and executable scripts, and protected UPP/LAPP/CTA/robots comparisons passed. No build system exists. This release changes text and metadata only; no CSS, pension entitlements, calculation claims or application functionality changes. Browser rendering has not been repeated for this wording-only patch.

The existing Federal indexing observation checkpoints remain unchanged; this is an additional editorial intervention to annotate when interpreting results. No new indexing request or acceptance guarantee. The previous live Google test passed, while indexed-data status was Discovered - currently not indexed. There is no established evidence that Canadian/US ambiguity caused that status.

Only the Federal HTML, homepage link text, Federal sitemap date and this excluded-from-publication documentation are included. Original dirty checkout and unrelated workstreams remain untouched. Verify GitHub Pages and served title, canonical, homepage link and sitemap after push. Rollback if these regress by reverting this scoped release commit.
