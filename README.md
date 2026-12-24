# t3a1.github.io

Source of my portfolio, <https://t3a1.github.io>.

Built by GitHub Pages with Jekyll: no build step to run.

| Path | Content |
|------|---------|
| `_layouts/page.html` | The only template: navigation and page header |
| `_includes/motif.html` | The four people and their agents, drawn in SVG |
| `_data/projects.yml` | Project list shown on the home page |
| `_data/i18n.yml` | Interface labels in French and English |
| `fr/`, `en/` | Home page and one page per project, in each language |
| `assets/css/site.css` | Styles (light and dark follow the system setting) |
| `assets/fonts/` | Schibsted Grotesk, under the SIL Open Font License |
| `assets/js/site.js` | Remembers the language, copies the e-mail address |

To add the résumé, put the PDF in `assets/cv/` and set `cv_fr` / `cv_en` in `_config.yml`.

Preview locally:

```sh
docker run --rm -p 4000:4000 -v "$PWD":/srv/jekyll jekyll/jekyll jekyll serve
```
