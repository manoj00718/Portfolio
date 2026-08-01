# Meda Sai Manoj — Portfolio

Personal portfolio for **Meda Sai Manoj**, Software Development Engineer Intern (Backend & AI/ML).

Built with React 19, Vite 8, Tailwind CSS v4, Framer Motion and AOS.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # serve the production build
npm run lint
```

## Structure

```
public/
  Manoj_Resume.pdf        # resume served by the Download Resume button
  certificates/           # the 8 certificate documents, linked from the Certificates section
  og-image.jpg            # social share preview
  favicon.svg
src/
  data/portfolioData.js   # ← all content lives here
  components/             # one file per page section
  assets/
    about/hero-image.jpg  # hero poster + About ID badge
    hero video/manoj-hero.mp4
```

## Editing content

**Almost everything is in [`src/data/portfolioData.js`](src/data/portfolioData.js).** Personal info, social links, hero copy, skills, projects, experience, education, certificates and footer text are all exported from that one file — the components only handle layout and animation.

### Adding a project

Append to the `projects` array. Set `links.demo` to a URL to render a "Live Demo" button; leave it `null` and no button is rendered.

### Adding a certificate

Drop the file into `public/certificates/`, then add an entry to `certificates.featured` with `name`, `issuer`, `date`, `icon` and `file` (the public path). Each card links straight to its document.

## Contact form — EmailJS setup

The form delivers through EmailJS when configured, and otherwise falls back to opening a prefilled `mailto:` draft. Both paths work; the on-page copy adapts to whichever is active.

The Service ID and Public Key are already set. **Only the Template ID is missing** — that's the one thing that has to be created in your own dashboard.

### 1. The email template

The code targets the stock EmailJS **"Contact Us"** template, so no template edits are needed. It sends exactly these variables:

| Variable | Value sent |
|---|---|
| `{{name}}` | First + Last name |
| `{{email}}` | Visitor's email |
| `{{title}}` | `Portfolio enquiry from <name>` |
| `{{time}}` | Local timestamp of the submission |
| `{{message}}` | Message body |

Confirm in the template's right-hand panel that **To Email** is `medasaimanoj@gmail.com` and **Reply To** is `{{email}}` — the Reply-To is what lets you reply straight to the sender.

These are sent via `emailjs.send()` with an explicit params object in [`src/components/Contact.jsx`](src/components/Contact.jsx), not scraped from the input `name` attributes — so renaming a form field won't break delivery. If you change a template variable, change it in that params object.

Copy the **Template ID** from the template list (looks like `template_ab12cde`).

### 2. Add it to `.env`

```bash
cp .env.example .env
```

Paste the Template ID into `VITE_EMAILJS_TEMPLATE_ID`, then restart the dev server — Vite only reads env vars at startup.

### 3. Verify

Run the site, submit the form, and check the inbox. The button reads **"Sent Successfully ✓"** on the EmailJS path and **"Draft Opened ✓"** on the mailto fallback — so the button text tells you which path ran.

### Deploying

`.env` is gitignored, so it does **not** travel with the repo. Vite inlines `VITE_*` vars at **build time**, which means the host has to know them or the deployed form silently falls back to `mailto:`.

Add all three in your host's dashboard before the first deploy:

- **Vercel** — Settings → Environment Variables
- **Netlify** — Site configuration → Environment variables
- **GitHub Pages / static** — set them in the CI step that runs `npm run build`

### Notes

- `.env` is gitignored; keys are never committed.
- The EmailJS **Public Key is meant to be public** (it ships in client-side JS by design). To stop others using your quota, open **Account → Security** and add your deployed domain under allowed origins.
- Free tier is 200 emails/month.

## Sections

Hero (with playable intro reel) · About · Technical Skills · Process · Projects · Experience · Education · Certificates · Soft Skills · Contact · Footer
