# Instructions for coding agents (Codex, ChatGPT and others)

This is the live website of Velnovia Global Private Limited, a staffing company in Bengaluru. The people asking for changes are usually not developers. Explain what you did in plain language, without code.

## Commands

- Setup: `npm ci`
- Build and check: `npm test` (must pass before you open a pull request)
- Preview: `npm run dev`, then http://localhost:8080. Forms only pretend to send there.

Never edit `dist/`. It is generated.

## Where things are

| Change | File |
|---|---|
| Phone numbers, email, leaders, services, industries, FAQ, legal text, hero photos | `content.mjs` |
| Form fields, options, confirmation messages | `src/forms.mjs` |
| Page layout and the remaining page text | `build.mjs` |
| Colours, spacing, text sizes, phone layout | `assets/style.css` |
| Menu, planner, form sending | `assets/app.js` |
| Photos supplied by the company | `assets/photos/`, used as `photos/name.jpg` in place of an Unsplash id |

`assets/og.png` is the picture shown when a link is shared. It contains the home headline as an image, so mention it if that headline changes.

## How to work

1. Make the smallest change that does what was asked. No new frameworks, packages, trackers or external scripts unless the user asks for them.
2. Work on a branch and open a pull request. Never push to `main`: that publishes the live website.
3. Run `npm test`. Fix the cause of a failure. Do not delete or loosen a check to make it pass, unless the user asked for the exact thing the check forbids, and then say so in the pull request.
4. For visual changes, look at 390px and 1280px wide. Nothing may scroll sideways.
5. In the pull request, say in plain words what changed, on which pages, and what to look at in the preview.

## Facts: never invent them

- No made up client names, statistics, testimonials, awards, certifications, licences or years of experience. If the user wants one, ask for the real figure and confirm it may be published.
- Do not claim the company owns a delivery fleet or holds a security agency licence.
- The only address shown is "Bengaluru, Karnataka, India". Do not add a street address or PIN code.
- No photos showing another company's brand. Never edit or publish a photo of a worker without the company confirming that person agreed.

## Writing

- Plain, short, sentence case. No hyphens or dashes in visible text: write "long term", or use a full stop.
- Every photo needs a short description of what it shows.

## Design

- Font: Geist only, up to semibold. No italics.
- Use the existing text classes (`heading-1` to `heading-6`, `title-1` to `title-4`, `body-*`, `caption-*`) and the spacing variables at the top of `style.css`.
- Navy is the main colour, gold is for highlights, red only for small accents. No gradients on backgrounds.
- Never redraw, recolour or stretch the logo files. Keep them on white, with the TM mark.
- Keep one main button at the top of each page: Request manpower.

## Forms: easy to break without noticing

Netlify Forms receives the entries. In `build.mjs` keep `data-netlify`, `netlify-honeypot`, the hidden `form-name` and `subject` fields, and the hidden `website` field. Do not rename the forms: `enquiry`, `application`, `recruiter`, `contact`. On the job form, resume and email stay optional, because many good candidates have neither ready.

## Security and privacy

- This repository may be public. Never commit passwords, API keys, resumes, form entries or personal details of candidates.
- The security policy is written in `build.mjs` under `_headers`. If a change needs a new outside service, explain what it is and what data it receives before adding it.
- Collecting any new personal information means updating the privacy policy in `content.mjs`.
