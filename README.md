# Repair is Us

Static website preserving the look and layout of therapyisus.com, adapted for the Repair is Us brand with suitable copy and images.

## Project Structure

- `index.html` – Home
- `about.html` – About
- `services.html` – Services
- `contact.html` – Contact
- `css/style.css` – Styles
- `js/main.js` – Small interactions
- `assets/` – Images and static assets

## Development

This is a static site with no build step.

## Deployment (GoDaddy)

1. Zip all files in the project root (keep `index.html` at the top level).
2. In GoDaddy Hosting (cPanel), open File Manager and upload into `public_html/` (or the site’s document root).
3. Ensure `index.html` is present in the document root.

## Contact Form

Currently uses `mailto:` for submissions. Replace with your preferred provider (e.g., GoDaddy form handler, Formspree) and update `contact.html` when email address is available.