# Deploying to GoDaddy (cPanel)

1) Create a ZIP of the site files
   - Include: `index.html`, other pages, `css/`, `js/`, `assets/`
   - Ensure `index.html` is at the top level of the ZIP

2) Upload to hosting
   - Log in to cPanel → File Manager → `public_html/` (or your domain root)
   - Upload the ZIP
   - Extract the ZIP so files land directly in the document root

3) Verify
   - Visit your domain and test navigation and contact form

Notes
- Contact form currently uses `mailto:`; replace with Formspree or GoDaddy email handler for production.