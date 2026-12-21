# CVCalculator SEO Growth Roadmap

## Purpose

This document is the primary SEO growth planning record for CVCalculator.ca.

It captures strategic decisions, measurement baselines, quality gates, and review criteria for organic acquisition work. Production implementation details remain in the root HTML files, `sitemap.xml`, `robots.txt`, `README.md`, `CLAUDE.md`, and `AGENTS.md`.

## Current content and product checkpoint — December 21, 2026

This checkpoint supersedes the historical candidate queue and immediate actions below; it does not replace the historical metrics. Reconciled against production commit `a41946e73c66c359abad8b7e6a7f1a73e5ad5bcd`. All dates for observation windows use America/Toronto.

### Published pension-plan inventory: nine guides

| Published guide | Canonical URL |
|---|---|
| OMERS | https://cvcalculator.ca/omers-commuted-value |
| HOOPP | https://cvcalculator.ca/hoopp-commuted-value |
| Ontario Teachers' | https://cvcalculator.ca/ontario-teachers-commuted-value |
| OPTrust | https://cvcalculator.ca/optrust-commuted-value |
| Ontario PSPP / OPB | https://cvcalculator.ca/pspp-ontario-commuted-value |
| Federal Public Service | https://cvcalculator.ca/federal-public-service-pension-transfer-value |
| CAAT — DBplus / DBprime | https://cvcalculator.ca/caat-commuted-value |
| University Pension Plan Ontario (UPP) | https://cvcalculator.ca/upp-commuted-value |
| Alberta Local Authorities Pension Plan (LAPP) | https://cvcalculator.ca/lapp-commuted-value |

The Federal guide was first published August 13, 2026 and substantively refreshed December 20 (`5890128` merge); its separate indexing experiment is preserved. UPP was published December 20 (`bb684bf`); LAPP was published December 21 (`a41946e`). Both Pages deployments and production content were verified. LAPP's Google indexing request was confirmed; submission is not proof of completed indexing or Google's selected canonical. The same distinction applies to other release records.

The [pension statement checklist](https://cvcalculator.ca/pension-statement-checklist) is a published supporting educational resource, not a tenth plan guide. It was published December 20 in `c9b9f40`. Its earned-pension versus projected-pension guidance supports the homepage, walkthrough, methodology and plan-guide journeys. It is not a web calculator or proof that the app represents every plan feature.

### CVCalculator 2.0 release alignment

- **iPhone/iPad:** public Apple lookup verifies version 2.0. Its release timestamp is December 16, 2026 at 02:49:22 UTC (December 15 at 21:49:22 in Toronto). Source: https://itunes.apple.com/lookup?id=6759869222&country=ca, checked December 21. Do not confuse the UTC store timestamp with an observation-window start.
- **Android:** the companion repository's `acceptance/19/README.md` release-operator record reports 2.0.0 (19) available at 100% production rollout on December 20. This supersedes earlier Alpha/review-only notes and the older local `pubspec.yaml` build number. The publicly cached Play listing still shows older maintenance copy; it is not evidence that every viewer received the new artwork or of cross-platform feature parity.
- The live [app walkthrough](https://cvcalculator.ca/app-walkthrough) explains the statement-driven workflow: match the earned pension amount to its start date and payment option, then review dates and assumptions. Free and CV Pro use the same calculation; Pro adds detail and analysis. Screenshots and feature descriptions are platform-specific. No universal pension-plan certification, administrator endorsement or LAPP funding-basis calculation compatibility is implied.

### Existing observation checkpoints — preserve independent gates

| Workstream | Existing start / milestone | 28-day checkpoint | 90-day checkpoint | Status / boundary |
|---|---|---|---|---|
| CAAT | November 13, 2026 publication | December 11, 2026 | February 11, 2027 | Recorded in [CAAT QA](caat-guide-qa.md); the first date has passed, but completion/results are not established here. Do not silently mark it complete or restart the window. |
| UPP | December 20, 2026 publication | January 17, 2027 | March 20, 2027 | Existing device-local, one-run reviews remain scheduled; see [UPP QA](upp-guide-qa.md). |
| LAPP | December 21, 2026 publication | January 18, 2027 | March 21, 2027 | Existing device-local, one-run reviews remain scheduled; see [LAPP QA](lapp-guide-qa.md). Device availability applies. |
| Federal | Original publication and separately governed indexing experiment; December 20 content refresh | Existing gate unchanged | Existing gate unchanged | Do not close, reset, reindex or invent replacement dates through this roadmap patch. |
| Statement checklist | December 20, 2026 publication | Review its contribution alongside the January 17 UPP checkpoint | Review alongside March 20 | Supporting measurement alignment only; no separate automation or new experiment is created. |

UPP's initial 28-day cohort is December 20–January 16 and its initial 90-day cohort ends March 19. LAPP's initial cohorts are December 21–January 17 and December 21–March 20. Use settled data and disclose lag rather than assuming the entire cohort is available on checkpoint morning. Do not reset these starts for this documentation update or for future routine sitemap changes.

At each relevant review, record exact windows, source freshness, indexing/canonical status, query relevance, impressions, clicks, CTR, position, organic landing and engaged sessions, checklist/walkthrough engagement and platform-qualified store intent. At 90 days compare independent settled 28-day windows and query/landing-page overlap. Suppressed rows are not zero, clicks are not installs or sales, and the historical June baseline is not a current traffic forecast. Preserve LAPP's legislative commencement, future-enhancement and model limitations. No app-release uplift or conversion causality is established merely by publication.

### Next research candidates

1. **Alberta PSPP** — clearly distinguish it from the already published Ontario PSPP / OPB guide.
2. **ATRF** — distinguish the Teachers' Pension Plan and Independent School Teachers' Pension Plan audiences from Ontario Teachers'.
3. **MEPP** — Alberta Management Employees Pension Plan.
4. **SFPP** — Alberta Special Forces Pension Plan.
5. **Further provincial opportunities** — prioritize distinct audiences and verifiable educational gaps; assess each plan independently.

This is a research queue, not authorization to draft, implement or publish another article. See [Alberta opportunities](alberta-content-opportunities.md) for dated membership evidence and [LAPP verification](lapp-source-verification.md) for reusable research qualifications. Investigate each candidate's own governance, retirement, portability, valuation, indexing, locking-in, tax treatment and released-model fit. Do not copy LAPP's rules, use Ontario assumptions for Alberta, or invent search volumes.

Existing GSC demand informs priorities but is not an absolute prerequisite for entering a new province. Verified audience, differentiated educational value, authoritative sources and an attainable search-intent opportunity can support deliberate geographical expansion. Publication remains quality-gated and separately owner-authorized, with no fixed article quota.

## SEO Growth Round 1 - Closed

### Objective

Establish topical authority for Canadian defined benefit pension decisions.

### Outcome

Achieved.

### Evidence

- Homepage is no longer the only organic acquisition surface.
- LIRA, OMERS, CIA rates, and calculator-support pages generate meaningful organic traffic.
- HOOPP and OTPP demonstrate early discovery signals.
- Internal linking has formed a coherent pension education cluster.
- Organic subscribers validate trust beyond search clicks.

### Baseline Metrics

Source: Google Search Console export `cvcalculator.ca-Performance-on-Search-2026-07-07.xlsx`, covering June 1, 2026 to June 30, 2026.

These metrics are the comparison baseline for SEO Growth Round 2.

| Metric | Baseline |
|---|---:|
| Total organic clicks | 354 |
| Homepage clicks | 249 |
| Homepage click share | 70.3% |
| Non-homepage clicks | 105 |
| Canada clicks | 348 |
| LIRA clicks | 47 |
| OMERS clicks | 22 |
| CIA rates clicks | 19 |
| HOOPP impressions | 191 |
| OTPP impressions | 25 |

### Lessons Learned

- Topical clusters outperform isolated articles.
- Evergreen educational content compounds.
- High editorial quality is a competitive advantage.
- Internal linking strengthens topical authority.
- Search Console should guide expansion priorities.
- Editorial QA reduces rework and improves consistency.
- Mobile experience appears to be a significant strength and should be preserved.

### Decision

Proceed to SEO Growth Round 2.

Round 1 objectives have been met. Future investment should prioritize expanding the pension-plan cluster while preserving the established editorial quality standard.

Success will be measured through distributed acquisition across multiple qualified landing pages rather than homepage growth alone.

## SEO Growth Round 2 - Pension Plan Cluster Expansion

### Objective

Demonstrate that the pension-plan guide model scales without reducing editorial quality.

### Primary KPI

Homepage click share decreases while total organic clicks increase.

This KPI must be interpreted as a pair. A falling homepage share is positive only when total organic clicks are stable or growing and non-homepage pages are gaining traffic.

### Secondary KPIs

- Non-homepage clicks increase.
- Additional pension-plan guides become meaningful landing pages.
- Existing evergreen content maintains rankings.
- Mobile CTR remains strong.
- App CTA engagement from article pages grows.

### Additional KPI

Track unique landing pages with at least 10 organic clicks per month.

Historical June 2026 baseline:

- Homepage
- LIRA
- OMERS
- CIA rates
- Calculator Canada

Success comes from increasing meaningful contributors, not merely publishing additional URLs.

### Readiness Gate

A new pension-plan guide should begin only when:

- Search Console demonstrates adjacent query demand, or documented audience and search-landscape research supports a differentiated geographical expansion.
- The pension plan has a genuine plan-specific differentiator.
- Existing pages have had time to stabilize.
- The article can meet the established editorial QA standard.
- The guide strengthens the overall topical cluster.

Do not publish plan guides on a fixed cadence if the evidence or quality gate is not met.

### Plan-Guide Expansion Checkpoint - August 2026 (historical)

The following records the August decision context, not the December 21 publication inventory or active candidate queue.

The Federal Public Service Pension Plan transfer value guide was published on August 13, 2026 in commit `e7b1132`, expanding the plan-specific cluster beyond Ontario. Current published sequence: OMERS -> HOOPP -> Ontario Teachers' -> Federal Public Service.

Next-guide candidates are PSPP Ontario, OPTrust, CAAT, and UPP, followed by additional provincial opportunities. PSPP is the current leading candidate but is not authorized automatically.

Before starting guide 5, allow the Federal guide time to index and review plan-page impressions, clicks, CTR, emerging plan-name queries, Federal's early performance, and any organic PSPP, OPTrust, CAAT, or UPP demand. Select the next guide from observed opportunity rather than publication cadence.

Continue deliberate, high-quality plan expansion without establishing a fixed content-production schedule.

## Quarterly Review

Evaluate:

- Homepage click share.
- Total clicks.
- Unique landing pages with at least 10 clicks per month.
- Top-performing pension-plan pages.
- Search Console query expansion.
- Mobile vs. desktop trends.
- Subscriber growth.
- App acquisition signals.

Adjust Round 2 priorities using evidence rather than publication cadence.
