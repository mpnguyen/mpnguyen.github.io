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
