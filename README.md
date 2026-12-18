# Doing Things Differently – website

A single-page static site. No build step, no framework: edit `index.html` and upload.

## Files

- `index.html` – the whole page (text, styles, illustration)
- `logo.svg` – the logo mark (also used as the browser tab icon)
- `fonts/` – Lexend (headings) and Atkinson Hyperlegible (body), self-hosted so no visitor data goes to Google. Both are free under the SIL Open Font Licence (licences included).

## Before going live

Search `index.html` for `EDIT ME` and `todo`. Fill in:

1. Session days/times, location, age range, group size, cost
2. Safeguarding (DBS, insurance)
3. A short personal introduction
4. The contact form: create a free form at https://formspree.io (sign up with the email address enquiries should go to), then replace `YOUR_FORM_ID` in `index.html` with the form's ID. Until then the form says "This form isn't connected yet" and sends nothing.

## Publishing on GitHub Pages (free)

1. Create a free GitHub account.
2. New repository → name it e.g. `doing-things-differently` → Public.
3. "Add file" → "Upload files" → drag in `index.html`, `logo.svg` and the `fonts` folder → Commit.
4. Settings → Pages → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)` → Save.
5. After a minute or two the site is live at `https://<username>.github.io/doing-things-differently/`.

To change text later: open `index.html` on GitHub, click the pencil icon, edit, commit. It republishes automatically.

## Custom domain (optional, ~£10–15 a year)

Buy a domain (e.g. `doingthingsdifferently.co.uk`, if available) from any registrar. In GitHub: Settings → Pages → Custom domain, enter it, and tick "Enforce HTTPS". At the registrar, add the DNS records GitHub's documentation lists (four `A` records for the bare domain, or a `CNAME` for `www`).

A matching email address (`hello@yourdomain`) needs email hosting or forwarding from the registrar; GitHub Pages does not provide email.
