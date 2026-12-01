# Calder & Pike website

Static one-page site. No build step.

Files: index.html, privacy.html, og-image.png (social preview, 1200x630), robots.txt, sitemap.xml, netlify.toml.

## Before going live
- Fill the yellow [placeholders]: company number / sole trader name (footer), legal name, address, providers and date (privacy.html).
- Set up hello@calderandpike.co.uk on the domain.
- Add the first sample ads and pilot results to the "Sample work" section when ready.

## Deploy (Vercel, free Hobby plan)
1. vercel.com > Add New > Project > import joerc3412/calderandpike. Framework preset: Other. No build command, output directory: root. Deploy.
2. Project > Settings > Domains > add calderandpike.co.uk and www.calderandpike.co.uk (redirect www to the bare domain).
3. At your domain registrar, add the DNS records Vercel shows (normally A @ 76.76.21.21 and CNAME www cname.vercel-dns.com). Leave any MX (email) records alone.
4. Every push to main redeploys the site automatically.

## Contact form
Uses FormSubmit (formsubmit.co). The first real submission from the live site sends an activation email to hello@calderandpike.co.uk: click the link in it once, or no messages are delivered. The form cannot send from the Claude preview or a file opened locally.
