# alexmiklashevsky.github.io

Live site: https://alex-miklashevsky.com/ (custom domain via IONOS DNS; also reachable at https://alexmiklashevsky.github.io/, which redirects)

Personal academic website of Alex Miklashevsky, built with [Quarto](https://quarto.org) and published on GitHub Pages.

## How to change content

Every push to `main` rebuilds and publishes the site automatically (GitHub Actions, about 1-2 minutes). You never need to upload HTML.

- **Small edits in the browser:** open a file on github.com, click the pencil icon, edit, „Commit changes“.
- **Longer edits on your computer:** open the project in RStudio, edit the `.qmd` files, preview with „Render Website“, then commit and push.

| What | Where |
|---|---|
| Home page (bio, research themes, links) | `index.qmd` |
| CV pages | `cv/*.qmd` |
| Publications | `data/publications.yml` (copy an entry, paste it at the top, change the fields) |
| Guides for students and colleagues | `students/*.qmd` |
| Contact, privacy | `contact.qmd`, `privacy.qmd` |
| Menu, footer, site settings | `_quarto.yml` |
| Colors and fonts | `assets/theme-light.scss`, `assets/theme-dark.scss`, `assets/site.css` |
| Visitor statistics (GoatCounter) | `_goatcounter.html` |

Portrait: save a photo as `images/portrait.jpg` and follow the comment in `index.qmd`.

## Privacy

The site sets no cookies and loads nothing from third parties (fonts are self-hosted, videos and maps are linked, not embedded). Fonts: Inter and Inter Tight (SIL Open Font License).
