# AdCypherByte Digital website

This is the refreshed AdCypherByte Digital website package.

## Design and pages
- White professional corporate design with navy and electric-blue accents.
- `/portfolio/` — corporate homepage.
- `/portfolio/about` — company overview.
- `/portfolio/services` — IT services.
- `/portfolio/solutions` — business and technology solutions.
- `/portfolio/projects` — dynamic project and video portfolio.
- `/portfolio/academy` — introduction to the Academy.
- `/portfolio/contact` — contact and enquiry page.
- `/portfolio/admin` — existing protected portfolio content manager.

## Existing backend retained
The existing Cloudflare Pages Functions API, D1 schema, project management interface and admin JavaScript are retained. Project content continues to load from `/portfolio/api/projects`.

## Deployment
1. Keep this repository's existing Cloudflare Pages project and D1 database binding.
2. Replace the repository contents with this package's contents (or upload the files into the existing repository, preserving the folder structure).
3. Commit and push to the deployment branch currently used by the Cloudflare Pages project.
4. After deployment, test `/portfolio/`, `/portfolio/services`, `/portfolio/projects` and `/portfolio/admin`.
5. Confirm the Cloudflare Access policy still protects `/portfolio/admin*` and `/portfolio/api/admin*`.

The contact form opens the visitor's email application with a pre-filled message to `info@adcypherbyte.com`; it does not store enquiries in a database.


## Careers and technology news update

- Added `/portfolio/careers` with role summaries, responsibilities, illustrative photos and an email-based expression-of-interest form.
- Added a floating IT News panel across public-facing pages. It links to live publisher/advisory pages; headlines are supplied by those publishers and are not cached on this site.
- Career enquiries are prepared as an email to `info@adcypherbyte.com`. Applicants must attach their CV or résumé manually before sending.
