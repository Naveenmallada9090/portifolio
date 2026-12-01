# Mallada Naveen — portfolio

A quiet desktop: window-like panels on a dark canvas. Plain HTML, CSS and
vanilla JS — no build step, no framework, no template.

## Files

```
portfolio/
├─ index.html                    markup
├─ assets/
│  ├─ css/style.css              all styles + the three themes
│  ├─ js/main.js                 theme, clock, calendar, graph, counters
│  ├─ img/avatar.svg             the "MN" mark
│  └─ Mallada_Naveen_Resume.pdf  opened in a new tab, not force-downloaded
└─ README.md
```

## Preview

Open `index.html`, or serve it:

```powershell
cd C:\Users\navee\portfolio
python -m http.server 5500
# http://localhost:5500
```

## Deploy

Already linked to Vercel. To ship a change:

```powershell
cd C:\Users\navee\portfolio
npx vercel --prod --yes
```

The production URL stays the same between deploys.

## Editing

| What | Where |
| --- | --- |
| Name, bio, stats | `index.html`, the `.window` block |
| Projects | `index.html`, `<ol class="projects">` |
| Notes | `index.html`, `<ol class="notes">` |
| Quote, links, status | the three panels in `.desktop` |
| Colours, spacing, type | `assets/css/style.css`, the `:root` token blocks |
| GitHub user for the graph | `assets/js/main.js`, the `github-contributions-api` URL |
| Résumé PDF | replace `assets/Mallada_Naveen_Resume.pdf` |

## Behaviour

- **Themes** — onyx / slate / paper, saved in `localStorage` as `mn-theme`.
- **Visits** — incremented per browser in `localStorage` as `mn-visits`. It is
  not a global counter and the card says so.
- **Graph** — pulled live from `github-contributions-api.jogruber.de`. If the
  request fails the grid still draws and says the API didn't answer.
- **Motion** — panels fade and rise 8px as they scroll in; nothing else moves.
  All of it is disabled under `prefers-reduced-motion`.
- **No JS** — the page is fully readable; only the counters and graph stay empty.
