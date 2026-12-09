# Damilola Adeniyi — Software Engineer Portfolio

Personal portfolio of Damilola Adeniyi, Software Engineer (.NET). It's a static site (HTML, CSS and a little
JavaScript) with no build step and no dependencies, so it runs on any free static host.

**Sections:** About · Experience · Projects (School Manager and QuoteGen case studies with screenshot
galleries) · Mentoring & training · Skills · Certifications & education · Contact.

## Preview locally

Open `index.html` in a browser, or serve the folder so paths behave exactly as they will online:

```bash
npx serve .            # or: python -m http.server 8000
```

## Deploy (free)

### GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<username>.github.io/<repository>/`.
   To serve it at `https://<username>.github.io/`, name the repository `<username>.github.io`.

`.nojekyll` is included so GitHub serves the files as they are.

### Netlify, Cloudflare Pages or Vercel
Import the repository and use these settings: **build command** empty, **publish/output directory** `.` (the
repository root). On Netlify you can also drag the folder onto <https://app.netlify.com/drop>.

## Project structure

```
├── index.html                     # All content
├── styles.css                     # Design tokens, light/dark themes, responsive layout
├── script.js                      # Theme toggle, mobile menu, galleries/lightbox, contact form
├── .nojekyll                      # Tells GitHub Pages to skip Jekyll
├── resume/
│   └── resume.html                # Source for the résumé PDF (A4, print to PDF)
└── assets/
    ├── Damilola-Adeniyi-Resume.pdf  # Generated from resume/resume.html
    └── img/
        ├── damilola-adeniyi.jpg   # Profile photo
        ├── favicon.svg
        └── projects/              # Project screenshots (JPEG)
```

## Updating content

- **Text:** edit `index.html`. Each section is a `<section id="...">` with a comment above it.
- **Résumé:** the PDF at `assets/Damilola-Adeniyi-Resume.pdf` is generated from `resume/resume.html`. Edit the
  HTML (keep it in step with `index.html`), serve the folder locally, then print it to PDF with Edge or Chrome:
  `msedge --headless=new --no-pdf-header-footer --print-to-pdf=assets/Damilola-Adeniyi-Resume.pdf http://localhost:8080/resume/resume.html`
  (or open the page and use *Print → Save as PDF*, A4, no headers and footers).
- **Screenshots:** drop new JPEGs in `assets/img/projects/` and update the matching `data-src` and
  `data-caption` attributes in the project's gallery. About 1440×900 works best for desktop shots and
  780×1688 for phone shots.
- **Colours and theme:** the tokens at the top of `styles.css` (`--accent`, `--bg` and so on). Dark-mode
  values are defined twice: once for the system setting and once for the manual toggle.
- **Contact form:** with no backend it opens the visitor's email app, pre-filled. To receive messages
  directly instead, point the form at a service such as Formspree (`<form action="https://formspree.io/f/…" method="POST">`)
  and remove the submit handler in `script.js`.

## About the project screenshots

The School Manager, QuoteGen and BiWayShop screenshots were taken from local builds of each application
(BiWayShop from the latest `dev` API and `main` Blazor branches), running against separate demo databases
filled with fictional schools, students, customers, products and orders. No real customer data appears on
this site, and BiWayShop's product images are generated illustrations. QuoteGen is also live at
<http://thequotegen.runasp.net/>.
