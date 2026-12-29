# SuperApplets · Marketing tools

[Open all 40 tools](https://superapplets.github.io/)

Clean keyword lists, prepare campaign links and check ad performance. No API keys, dependencies or backend.

- [Duplicate keyword remover](https://superapplets.github.io/keyword-deduplicator/) — Keep first spelling while ignoring case and extra whitespace.
- [Repeated phrase finder](https://superapplets.github.io/phrase-counter/) — Count lines containing each repeated two-word phrase.
- [Keyword grouper](https://superapplets.github.io/keyword-grouper/) — Group by the first matching seed word. Use comma-separated seeds.
- [Keyword combination generator](https://superapplets.github.io/keyword-combination-generator/) — Enter comma-separated alternatives per line. Combine one item from each line.
- [Keyword permuter](https://superapplets.github.io/keyword-permuter/) — Generate every word order for up to seven words.
- [Keyword density](https://superapplets.github.io/keyword-density/) — Count words and their share of all words.
- [N-gram analyzer](https://superapplets.github.io/n-gram-analyzer/) — Count overlapping sequences within each line.
- [Long-tail keyword filter](https://superapplets.github.io/long-tail-keyword-filter/) — Keep terms with at least the selected word count.
- [Keyword exclusion filter](https://superapplets.github.io/keyword-exclusion-filter/) — Remove lines containing any comma-separated phrase.
- [Keyword intent sorter](https://superapplets.github.io/keyword-intent-sorter/) — Label likely intent using English cue words. Review ambiguous terms.
- [Match type generator](https://superapplets.github.io/match-type-generator/) — Wrap bare keywords in exact or phrase match notation.
- [Negative keyword conflict finder](https://superapplets.github.io/negative-keyword-conflict-finder/) — Flag keywords containing a complete negative phrase, using literal word order.
- [Ad headline length checker](https://superapplets.github.io/ad-headline-length-checker/) — Show remaining characters against your chosen limit. Counts Unicode code points.
- [Bulk UTM builder](https://superapplets.github.io/bulk-utm-builder/) — Set source, medium and campaign on each URL. Keep unrelated parameters.
- [Tracking parameter cleaner](https://superapplets.github.io/tracking-parameter-cleaner/) — Remove UTM tags, gclid, msclkid and fbclid from links.
- [Campaign name builder](https://superapplets.github.io/campaign-name-builder/) — Combine pipe-separated campaign dimensions into normalized labels.
- [URL slug generator](https://superapplets.github.io/url-slug-generator/) — Turn titles into lowercase URL segments, one per line.
- [Canonical tag generator](https://superapplets.github.io/canonical-tag-generator/) — Create HTML canonical tags from absolute page URLs.
- [Sitemap generator](https://superapplets.github.io/sitemap-generator/) — Generate a deduplicated XML sitemap for a single host.
- [Hreflang generator](https://superapplets.github.io/hreflang-generator/) — Enter language code | full URL per line for one translation group.
- [Redirect map builder](https://superapplets.github.io/redirect-map-builder/) — Create a two-column CSV from old URL | new URL pairs.
- [Robots file builder](https://superapplets.github.io/robots-file-builder/) — Enter one path per line to disallow for all crawlers. Review before deploying.
- [Local landing page titles](https://superapplets.github.io/local-landing-page-titles/) — Enter one location per line to preview localized headings.
- [Local business schema](https://superapplets.github.io/local-business-schema/) — Generate JSON-LD objects from business name | location URL pairs.
- [FAQ schema generator](https://superapplets.github.io/faq-schema-generator/) — Build FAQPage JSON-LD from question | answer pairs.
- [Search snippet preview](https://superapplets.github.io/search-snippet-preview/) — Preview plain text title, URL and description with editorial length hints.
- [Domain frequency report](https://superapplets.github.io/domain-frequency-report/) — Count hostnames across a list of URLs.
- [URL depth report](https://superapplets.github.io/url-depth-report/) — Count path segments and flag the deepest URLs first.
- [Open Graph tags](https://superapplets.github.io/open-graph-tags/) — Create basic sharing tags for a title, page and image.
- [Anchor text report](https://superapplets.github.io/anchor-text-report/) — Find repeated link labels across label | destination pairs.
- [Click-through rate](https://superapplets.github.io/click-through-rate/) — Enter clicks | impressions per line. Use plain numbers and consistent currency units.
- [Cost per click](https://superapplets.github.io/cost-per-click/) — Enter spend | clicks per line. Use plain numbers and consistent currency units.
- [Cost per acquisition](https://superapplets.github.io/cost-per-acquisition/) — Enter spend | conversions per line. Use plain numbers and consistent currency units.
- [Cost per thousand impressions](https://superapplets.github.io/cost-per-thousand-impressions/) — Enter spend | impressions per line. Use plain numbers and consistent currency units.
- [Return on ad spend](https://superapplets.github.io/return-on-ad-spend/) — Enter revenue | spend per line. Use plain numbers and consistent currency units.
- [Conversion rate](https://superapplets.github.io/conversion-rate/) — Enter conversions | visits per line. Use plain numbers and consistent currency units.
- [Average order value](https://superapplets.github.io/average-order-value/) — Enter revenue | orders per line. Use plain numbers and consistent currency units.
- [Daily budget pacing](https://superapplets.github.io/daily-budget-pacing/) — Enter remaining budget | remaining days per line. Use plain numbers and consistent currency units.
- [Break-even ROAS](https://superapplets.github.io/break-even-roas/) — Enter sale price | variable cost before ads per line. Use plain numbers and consistent currency units.
- [Lead target budget](https://superapplets.github.io/lead-target-budget/) — Enter target customers | acquisition cost per line. Use plain numbers and consistent currency units.

## Development

Run `python3 -m http.server 8000` from the root, then open http://localhost:8000/. Run `node checks.mjs` with Node 22+. The catalog order in tools.js matches the numeric IDs in the individual HTML files. Keep these in sync when adding new tools.

[Taraprasad Swain](https://taraprasad.com/) · [SuperApplets](https://superapplets.com/)
