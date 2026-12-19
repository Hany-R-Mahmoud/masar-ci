# Review Team follow-up — MasarCI, 2026-12-12

Reviewed production baseline: `f3a72c9397bb8318271ab1ac96d8dbe219200130`. Observations about indexing refer to delivered metadata and robots policy, not whether a search engine has indexed the site. The checked browser baseline used disposable local state; no real infrastructure, workflow execution, or cluster was involved.

| Finding | Disposition |
|---|---|
| 1 | Partial. Workspaces are distinct, but Environment Contracts already compares names across saved source files. Names are not runtime bindings. The panel and landing now state that limit. A complete pipeline/change-set graph is separate product work. |
| 2 | English-only is fact; an Arabic name is not a bilingual contract. Keep locale and RTL expansion as a product decision. |
| 3 | Confirmed coverage gap, not a missing rule. UNPIN-002 had treated major tags as pinned. It now warns on modeled remote action refs without a full SHA and offers no guessed substitute. Local steps and Docker refs are not classified by this SHA rule. |
| 4 | Gulf templates are real, but absence of a Cairo example is localization scope, not a broken workflow. |
| 5 | Not demonstrated. Keyboard instructions do not prove touch-only failure, and workspaces already expose mobile controls. Mobile Chromium coverage is not physical-device certification. |
| 6 | Confirmed generic 404 recovery gap. Added links back to the four actual workspaces without changing unknown-route status. |
| 7 | Initial “not yet saved” was expected. The Docker example produced “Saved locally” and restored after reload in a disposable browser. No new persistence behavior was added. |
| 8 | Confirmed automatically shown content and duplicate Actions entry points. Replaced them with one user-initiated install/help control on each workbench; no install promotion on the landing or 404. |
| 9 | Homepage-only sitemap was confirmed. Added direct public resource pages; preserved the intentional workbench noindex policy. Product pages for additional indexing remain optional. |
| 10 | Confirmed lack of useful footer links; added privacy and rule coverage links and removed the unsupported counter placeholder. |
| 11 | Confirmed by source: the public visitor counter sent a browser ID and app slug. Removed the app counter and Analytics component, and documented local storage and ordinary hosting requests. No claim about underlying host logs. |
| 12 | Partial. A mutable image tag and all-interface host ports are useful advisory signals, now surfaced. Environment-variable references and published ports do not imply leaks or public network reachability. The port check is scoped to recognizable Compose short syntax. |
| 13 | Confirmed coverage discoverability gap. Published the available rule notes and removed “secure/ready” assurances from zero findings. |
| 14 | Product positioning suggestion, not a regression; narrowed the landing promise without unsupported metrics or a redesign. |
| 15 | Confirmed shared metadata. Added per-workbench title/description and allowed Next to construct the 404 without the inherited marketing card. |
| 16 | Manifest shortcuts/screenshots/categories are enhancements. A noindex policy does not by itself make the installed launch route invalid. No manifest contract change. |
| 17 | Unified internal route arrows while leaving the scroll affordance distinct. The JSX already emits a single step number (e.g. 01); extracted spacing alone is not evidence of broken visual layout. |
| 18 | No external version guarantee existed in the checked UI. A checked-at catalog with provider metadata is separate scope; no guessing, automation, or remote registry request was added. |
| 19 | Feedback/pricing/roadmap are product decisions. Added relevant privacy and rule coverage links, not a sales funnel. |
| 20 | Cache list is observable; no performance impact quantified. Preserved the current shell strategy pending measurements; do not report a measured speedup. |
| 21 | Confirmed empty sample relationships. The Terraform fixture now references its bucket from a versioning resource and a regression checks that exact plan edge. |
| 22 | Confirmed shared homepage OG URL. Each canonical workbench has its own URL; the Actions alias points to its canonical route, and the 404 no longer emits a homepage card. |

References: [GitHub secure use](https://docs.github.com/en/actions/reference/security/secure-use), [Docker Compose workload specification](https://docs.docker.com/reference/compose-file/workload-spec/).

## For future reviews

Record both HTTP status and final URL, distinguish source / extracted text / browser behavior, compare the deployed commit to the intended GitHub revision, and do the click + reload or viewport test before treating a snapshot as a broken interaction. Keep analyzer coverage limits, confirmed defects and product opportunities separate. Do not infer runtime network accessibility from a string in a template.

## Verification of this branch

- 91 unit/component tests, source policy lint, TypeScript and static export passed.
- Headless Chrome at 390 and 1440 px verified one install control on each workspace, on-demand help with Escape, no automatic prompt on home/404, Docker save and restore with advisory findings, Terraform’s sample relationship, distinct workspace titles/canonicals/share URLs, /privacy, /rules, and exported 404 recovery. No page errors or former visitor/analytics requests in this smoke test. The loopback server served the built 404 with true HTTP 404; production host routing should be rechecked after merge.
- Actual mobile installation, live registry/version lookup, cluster/runtime behavior, Lighthouse, and warm/cold offline behavior were not tested.
