# OmniChannel Health website (static HTML)

Plain HTML, CSS and JavaScript. No build step and nothing to install. Open `index.html` in a browser, or host the folder anywhere.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Surgical savings and item list | `savings.html` |
| Disruption support | `disruption-support.html` |
| Questions | `questions.html` |
| Contact, quote request | `contact.html`, `quote.html` |
| Quality assurance | `quality-assurance.html` |
| Product pages | `da-vinci-*.html`, `ethicon-surgical-products.html`, `medtronic-covidien-surgical-products.html` |
| Copilot, company facts, advisor tips, testimonials | `copilot.html`, `facts.html`, `advisor-tips.html`, `testimonials.html` |
| Privacy policy, SMS terms | `privacy/`, `sms-terms/` |
| Page not found | `404.html` |

- `css/style.css`: styles for every page.
- `js/site.js`: menu, item search and requests.
- `docs/`, `fonts/`, `img/`, `video/`: downloads and media.
- The header and footer are repeated in each page, so change them in every file.

Requests open a pre-filled email in the visitor's email app.
