# mpnguyen.github.io

Personal site and blog, built with [Astro](https://astro.build) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `master`.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Edit content

- **CV:** `src/data/cv.ts` (profile, experience, skills, education).
- **Blog posts:** add a Markdown file to `src/content/blog/`. See `writing-posts.md` for the
  frontmatter. Posts with `draft: true` show only in `npm run dev`.
- **Print / PDF:** printing the home page gives a clean one-column CV.

## Private blog

`/private/` lists posts that only I can read. They never touch this repo: they live in a Supabase
project (`supabase/schema.sql`), behind Row Level Security that lets only allowlisted emails read
them and their assets.

- **Publish:** from the drypoint studio in `my-articles` ("Publish private"), which uploads the
  built article and its assets with the secret key from that repo's `.env`.
- **Sign in:** enter the email on `/private/`, open the emailed link on any device (the phone, say).
  The link lands on `/private/auth/`, which shows a 6-digit code to type on the first device, or
  "Continue" to read on that device. The code comes from the `device-code` Edge Function
  (`supabase/functions/device-code/`), so no custom email template or SMTP is needed.
- **Keep-alive:** free Supabase projects pause after 7 idle days;
  `.github/workflows/supabase-keepalive.yml` reads a row from `public.keepalive` a few times every 4 hours.
