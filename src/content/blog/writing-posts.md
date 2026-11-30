---
title: How to write a post
description: A template showing the frontmatter and Markdown features this blog supports.
date: 2026-11-29
tags: [meta]
draft: true
---

This post is a **draft** (`draft: true`), so it only appears when running `npm run dev`
and is never published. Copy this file to start a new post, then delete it.

## Frontmatter

Every post needs `title`, `description` and `date`. `tags`, `updated`, `draft` and `image` are optional.

Each post gets a social preview image generated from its title, date and tags at `/og/<slug>.png`
(see `src/lib/og-image.ts`). To use a photo instead, set `image` to a path relative to the post,
for example `image: ../../assets/blog/my-post/cover.jpg`. Use at least 1200×630; smaller images
are not enlarged.

## Code

```ts
const greet = (name: string) => `Hello, ${name}!`;
```

> Quotes, lists, images and links all work as normal Markdown.
