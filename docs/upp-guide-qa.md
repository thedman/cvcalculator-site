# Authorized release verification — 2026-12-20

This addendum supersedes the local-only release boundary and baseline statements in the historical review below. The owner explicitly authorized UPP publication, indexing and observation checkpoints.

- Reconciled in isolated branch `codex/upp-publication-2026-12-20` against production `589012853b998f61bd6635b05267418780bf72b8`, which includes the newer Federal guide and pension-statement campaign. The shared dirty checkout was not reset or overwritten.
- Only the nine approved UPP files listed below are staged for release. No LAPP files, links or source changes, credentials, private evidence, newsletters or Teachers draft are included.
- Visible publication/review date, Article publication/modification dates, UPP sitemap date and relevant discovery-page sitemap dates are December 20, 2026 (America/Toronto). Status is Published. This is day0 for UPP observation.
- Linked the existing production `/pension-statement-checklist` from the UPP-specific checklist. The checklist article itself remains unchanged; the earlier assessment's missing-checklist observation is historical.
- Repeated factual checks: current May1,2026 plan,12month continuity, ERD/appendix eligibility, Toronto transition, deferred actuarial equivalence, initial indexation commitment through Jan1,2028 and conditional later adjustments; current Ontario Regulation90920(1), CRA and Justice8517. Justice displayed consolidation current to2026-11-29, amended2026-11-04. No substantive pension rules changed from the reviewed draft.
- Release HTML, local targets/fragments, canonical, Organization author, six FAQ pairs, published metadata, CSP hashes, XML sitemap and JS syntax pass. UPP has59links including its new checklist link. Offline CTA checks pass for both routes and both app destinations; no analytics/store test click was transmitted.
- Responsive checks repeated at1440,390,320 CSS pixels: zero overflow, reading font19px/16.206px/16px; published date visible. Keyboard skip link has visible3px outline and focuses main. Browser warning/error log empty during guide QA.
-25external URLs rechecked:7direct HTTP200; remaining protected UPP/FSRA/Justice and timed-out CRA pages all loaded through ordinary Chrome navigation. Scripted HTTP failures are access limitations, not silently reported successes. Evidence is in the sibling `upp-release-evidence` directory outside this repository.
- The unmodified security regression fails at the same `textContent` assertion against latest production baseline and the release. In-memory redirection of only that stale assertion to unchanged `cv-assistant.js` lets all remaining static checks pass. The original suite remains a known failure; neither test nor chat functionality is modified.
- New production Federal guide is preserved byte-for-byte in working-tree representation: SHA256 `b5d9a19170b80d03e84f596471251211017bd80ce382093f2d4b657a16056ebc`. Federal sitemap date remains2026-12-20 from its own release. Existing leaving-employer experiment source, chat files, statement checklist, robots, CNAME and Pages exclusions equal the production base.

Pre-release disposition: GO under the owner's publication authorization, with the documented pre-existing regression limitation. GitHub Pages source verified `main` at repository root, legacy Pages build. Production deployment, served-content equality, discovery/indexability, GSC request and scheduling results must be verified after push and reported in the release completion evidence; no pre-release claim of those results is made here.

Observation checkpoints: January17,2027 (28days after release; initial Dec20–Jan16 cohort) and March20,2027 (90days; initial Dec20–Mar19 cohort), America/Toronto. Review settled GSC impressions/clicks/CTR/position and query relevance, canonical/index status, organic landing and engaged sessions, walkthrough activity and destination-qualified store intent. At90days compare independent final28day windows and cannibalization. Missing/suppressed rows are not zero; clicks are not installs or sales. Read-only reviews only; no automatic content edits, deployment or reindexing. Federal's experiment remains separate.

Rollback trigger: failed/mismatched Pages publication, inaccessible or nonindexable UPP page, incorrect canonical/sitemap, broken approved discovery/CTA behavior, or a material factual issue. A rollback would revert only the UPP release commit on the then-current branch after checking concurrent changes; no force push or broad reset.

---

# UPP guide — local publication review

Reviewed **2026-12-20**. Baseline HEAD: `0eb5688fc885c405bcb896d3bb2a83f47cfb2bce`. **GO for owner publication review; HOLD production release until separately authorized.** No commit, push, merge, deployment or indexing request was performed.

## Exact file inventory

| File | Disposition / purpose |
|---|---|
| `upp-commuted-value.html` | New educational article, metadata, Article / BreadcrumbList / six FAQ entities; existing reading styles, navigation, assistant and store attribution |
| `drafts/upp-commuted-value.md` | Original editorial draft, matching article prose; excluded from Pages by existing configuration |
| `index.html` | One UPP tile in the existing plan directory, with existing internal-discovery analytics attributes |
| `commuted-value-calculator-canada.html` | One contextual statement-checklist link; corresponding modification date and JSON-LD CSP hash |
| `cv-store-cta-attribution.js` | One UPP metadata mapping; existing dispatch logic and destinations unchanged |
| `sitemap.xml` | One UPP URL; modification date for the methodology page's contextual addition |
| `docs/upp-opportunity-assessment.md` | Decision, fresh GSC/GA4 comparison, demand limitations, audience, competition, scoring and observation plan |
| `docs/upp-source-verification.md` | Primary-source matrix, versions, qualifications and maintenance triggers |
| `docs/upp-guide-qa.md` | This review and release handoff |

No dependency, framework, backend, CSS system, hosting configuration, DNS, CNAME or infrastructure changes. Three pre-existing untracked files remain outside this work: `docs/newsletter-gate-a.md`, `docs/newsletter-gate-b-october-2026.md`, `drafts/ontario-teachers-commuted-value.md`.

## Editorial and independent factual review

Independent research/review agent checked eligibility, multiple-employer continuity, Toronto conversion transitions, retirement, deferred indexation, survivor/bridge qualifications, tax separation and estimation limits against primary sources. Final review: **PASS within the stated educational scope**, not professional legal, actuarial or tax certification.

Corrections applied:

- Current membership/rejoining period is12months; no imported90day rule.
- Ordinary CV eligibility uses membership termination and Early Retirement Date, with appendix exceptions; resignation age alone is insufficient.
- Added the plan's initial75%-CPI commitment through the January1,2028 adjustment, while distinguishing later funded conditional increases and pensions in payment from deferred growth.
- Pre-ERD deferred commencement uses actuarial equivalence; no blanket active-member5% reduction.
- Current rendered Ontario Regulation909 §20(1) and PBA42 were successfully read after initial research-tool retrieval failures. Article gives the60day statutory baseline for section42 elections, with applicable employment/membership event and individual package/extension questions; no invented quote-validity period.
- Toronto's stage2 transition is dated and portion-specific, not a blanket transfer-until65 claim.
- Local Article status changed from inherited `Published` to `Draft`; publication date remains unset; breadcrumb schema matches the visible plan-directory breadcrumb.

Education precedes the app section. No member numerical scenario, personalized recommendation, UPP endorsement, certified compatibility, guaranteed replication, family-law valuation or future-CV promise. Benefit portions and material unsupported terms are expressly identified as reasons an estimate may not represent the complete entitlement. Tax language distinguishes Ontario pension rules from federal taxation and DB-to-DB from RRSP-type transfers.

Original paraphrases and source links replace administrator quotations. Documented checklist variation: begin with employment/membership and mixed benefits, then explain CV and eligibility, since these determine whether the question is meaningful. Rate, tax, comparison, estimate, questions, related-resource and FAQ coverage remain present. Six FAQs match visible text exactly. There is no renamed generic-plan template body.

## Technical and visual evidence

| Check | Result / limit |
|---|---|
| Route conflict | Live proposed URL returned404 before implementation; no local dedicated UPP route, directory or alternate canonical existed |
| Static markup | Three changed HTML documents: balanced tags, no duplicate attributes/IDs; new guide has oneH1, semantic headings, labelled contents, main and related-resource regions |
| Canonical / social / schema | UPP canonical, Article URL/mainEntity and final breadcrumb agree; Organization author; JSON-LD parses; six FAQ answers equal visible text |
| Publication metadata | `dateModified`2026-12-20, `creativeWorkStatus: Draft`, no `datePublished`; visible publication-pending status intentional until actual release |
| Sitemap / robots | UPP included exactly once; XML parses; robots allows pages and references the existing sitemap |
| Internal links / fragments | All local targets and anchors resolved across new guide, homepage and methodology page (58 /50 /26 links respectively, including external/mail links in counts) |
| External destinations |25unique external article URLs checked.22direct HTTP200; Justice8517 returned403 and twoCRA requests timed out/reset in scripted checks. All three exceptions subsequently loaded and were read in Chrome. Ontario pages' rawHTTP returned only an app shell; current rendered Act/Regulation were read successfully. No known broken article destination remains |
| Responsive | Actual CSS viewports1440×1000,390×844,320×740; no horizontal overflow or clipped article text. Root scroll widths1425/375/305 account for scrollbar. Body reading text19px /16.206px /16px. Homepage tile checked at390px |
| Contents / keyboard | Initial global `nav` layout made mobile contents awkward; changed to a labelled section. Checklist anchor now activates. FirstTab reaches visible skip link with3px outline; Return focuses main `#article`. No keyboard trap observed in scoped navigation |
| Contrast | Computed sampled ratios: hero heading15.71:1, intro13.97:1, metadata11.30:1, body11.26:1, body link11.57:1, CTA13.46:1. Links remain underlined. This is focused manual/DOM QA, not a complete assistive-technology certification |
| CTAs | Offline VM checks for both extensionless and `.html` paths × iOS/Android: correct destination product/platform, page/category/topic, UPP contentID, entry point, campaignID; original store URL unchanged; no actual click sent to GA4/store |
| CSP / JavaScript | Final new-guide and modified methodology inline hashes match normalized parsed script content; attribution JS syntax check passes; no inline event handlers. Browser error/warning logs were empty during guide review |
| Duplicate content | No verbatim body paragraph of20+words matched another local page; title/canonical are unique. This is a local check, not a web-wide plagiarism guarantee. Strategic query overlap is discussed in the opportunity assessment |
| Diff / build | `git diff --check` passes. Static site has no build system or dependency installation requirement; no app build implied |

QA artifacts are outside the repository at:

`C:/Users/frags/.codex/visualizations/2026/11/13/01a1d661-f1d3-7532-b4b7-ebf0f374da12/upp/`

Files include `desktop-1440.jpg`, `mobile-390.jpg`, `mobile-320.jpg`, `checklist-390.jpg`, `homepage-discovery-390.jpg`, `static-qa.json`, `source-link-checks.json`. HTTP evidence preserves the original scripted exceptions; the browser resolution above supersedes them as link-access findings. Browser capture scaling intermittently needed viewport reset; the final three saved responsive captures were taken after resetting each override. Viewport restored afterward.

## Existing regression limitation — not a green suite claim

`node docs/security-closeout-regression.cjs --static-only` **fails** at line102: it expects `textContent` inside `index.html`. Reproduced against unchanged HEAD's homepage, which likewise has no such inline token. Existing rendering moved to external `cv-assistant.js`, which does contain `textContent`; this UPP work does not change either renderer or chat behavior.

A separate in-memory diagnostic redirected only that assertion to the existing external renderer; all remaining static checks passed, with zero live HTTP/AI/email calls. The checked-in regression file was not edited. This diagnostic is not a claim that the original command passed. Keep the stale assertion as a separately scoped maintenance observation; a clean unmodified suite pass cannot currently be reported.

The homepage also has an unchanged baseline JSON-LD hash absent from its CSP allowlist. Its executable inline hashes pass; JSON-LD is non-executing data, parses correctly, and no associated browser CSP error was observed. Homepage scripts and CSP are byte-equivalent in content to HEAD. No allowlist broadening was made as part of UPP.

## Protected content

Before/after SHA256 checks agree:

- Federal guide: `F266ABD34473C1F7A04D2B6441BA9DFCB27E5EE1C5D88C5862CE4BBD4B814297`
- Existing leaving-employer experiment source: `A94F34A282283AF8DB37252542AFA81F8455C3B9D419E8ABB4D062B2A41C62BD`

No Federal article, experiment-source content, Federal sitemap entry or experiment instruction/measurement state was changed. No GSC inspection/indexing write was performed. CTA mapping uses the same existing dispatch logic for other pages.

## Owner release handoff

No material UPP factual or layout blocker remains within this educational scope. **Publication remains on HOLD for separate owner authorization and release-date finalization.** Before any future release:

1. Set the actual release date visibly and in Article `datePublished`; remove publication-pending wording and set final status. Refresh modification/sitemap dates where appropriate and regenerate the JSON-LD CSP hash.
2. Recheck current UPP plan/transition/indexation rules, Ontario statutory timing and federal tax sources if publication is delayed. Confirm the bounded estimate wording remains consistent with the released apps.
3. Rerun scoped metadata, links, attribution and responsive checks; acknowledge the unchanged stale regression assertion unless separately maintained. Do not silently report the original suite as passing.
4. Present the exact final diff for owner release approval. Deploy/index only under separate authorization using GitHub Pages' established workflow. Start28day/90day UPP observation windows from actual publication, independently of Federal.

Last technical review:2026-12-20. Next scheduled review:2027-03-01, or sooner on source/model changes described in the matrix.
