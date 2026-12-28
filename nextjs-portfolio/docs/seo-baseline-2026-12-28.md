# SEO baseline, 28 December 2026

Taken before the positioning and SEO release. Compare against it 2 to 6 weeks after the release.

## Google Search Console (web search, 27 Sep to 26 Dec 2026)

| Metric | Value |
| --- | --- |
| Clicks | 7 |
| Impressions | 1,410 |
| CTR | 0.5% |
| Average position | 16.2 |
| Indexed pages | 45 |
| Not indexed | 83 (40 noindex on purpose, 19 not found, 14 crawled but not indexed, 4 redirects, 3 alternate canonical, 2 discovered, 1 robots) |
| External links | 303, of which 287 come from luxenail.art, 6 foundpeers.com, 4 github.com, 4 noxivo.pro, 1 linktr.ee |

### Pages with the most impressions

| Page | Clicks | Impressions | Position |
| --- | --- | --- | --- |
| /blog/n8n-vs-zapier-vs-make (removed on 28 Dec, redirects) | 0 | 446 | 14.9 |
| /blog/wordpress-vs-custom-website | 0 | 271 | 21.6 |
| /projects/chaktech | 1 | 126 | 9.6 |
| /blog/questions-to-answer-before-hiring-a-mobile-app-developer | 1 | 94 | 19.1 |
| / | 2 | 82 | 14.0 |
| /projects/hti-ecommerce | 0 | 57 | 29.1 |
| /projects/noxivo | 0 | 52 | 6.7 |
| /projects/synclead | 0 | 49 | 7.1 |
| /projects/anlingo | 0 | 40 | 9.9 |
| /projects/adaptifit | 2 | 37 | 11.1 |
| /projects/luxe-spa | 1 | 29 | 34.8 |

Expect total impressions to fall by about a third, because the n8n comparison post was removed. It never earned a click. Judge the release on the other pages.

### Countries by impressions

United States 336, Germany 118, France 88, Tunisia 83, India 82, Spain 69, Switzerland 55.

### Keyword map from real queries

| Intent | Queries seen | Target page |
| --- | --- | --- |
| Compare WordPress and custom | wordpress vs custom cms, wordpress or custom websites, custom cms vs wordpress | /blog/wordpress-vs-custom-website |
| Prepare to hire an app developer | questions to ask when hiring a mobile app developer | /blog/questions-to-answer-before-hiring-a-mobile-app-developer |
| Hire an app developer | none yet | /mobile-app-developer |
| Product names | noxivo, chaktech, synclead | project pages |

The 19 "not found" URLs are code paths (for example /lib/dataService) that Google read out of code samples, plus a separate subdomain. They need no redirects.

## Lighthouse, home page, phone, lab data

| Metric | Value |
| --- | --- |
| Performance | 70 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 92 (the Cloudflare robots.txt block is reported as an error) |
| First Contentful Paint | 1.8 s |
| Largest Contentful Paint | 3.6 s |
| Total Blocking Time | 790 ms |
| Cumulative Layout Shift | 0.035 |
| Page weight | 758 KB (Google tag 181 KB) |

One run on one machine, so treat small changes as noise.
