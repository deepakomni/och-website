# OmniChannel Health website (static HTML)

Plain HTML, CSS and JavaScript. No build step and nothing to install. Open `index.html` in a browser, or host the folder anywhere.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Savings calculator and price lists | `savings.html` |
| Disruption support | `disruption-support.html` |
| Questions | `questions.html` |
| Contact | `contact.html` |
| Quality assurance | `quality-assurance.html` |
| Excess inventory | `excess-inventory.html` |
| Insights (list, plus one file per article) | `insights/` |
| Privacy policy, SMS terms | `privacy/`, `sms-terms/` |
| Page not found | `404.html` |

- `css/style.css`: styles for every page except privacy, SMS terms and 404, which carry their own.
- `js/`: `site.js` (menu, scrolling) and `request-form.js` (forms) load on every main page. `home.js`, `calculator.js` and `insight.js` load where needed.
- `js/videos.js`: paste YouTube video IDs here.
- The header, footer and request window are repeated in each page, so change them in every file.

## Forms

There is no server here, so forms open a pre-filled email in the visitor's email app, and the visitor attaches any file themselves. To send from the page, set `ENDPOINT` in `js/request-form.js`.
# och-website
