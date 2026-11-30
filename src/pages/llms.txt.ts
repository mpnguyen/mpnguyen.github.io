import type { APIContext } from 'astro';
import { getPublishedPosts } from '../lib/posts';
import { profile, featured } from '../data/cv';

// llms.txt (https://llmstxt.org/): a Markdown index of this site for LLMs and agents.
export async function GET(context: APIContext) {
  const site = context.site!;
  const url = (path: string) => new URL(path, site).href;
  const posts = await getPublishedPosts();

  const body = [
    `# ${profile.name}`,
    '',
    `> ${profile.summary[0]}`,
    '',
    profile.summary.slice(1).join('\n\n'),
    '',
    '## CV',
    '',
    `- [CV (Markdown)](${url('/cv.md')}): full work history, projects, skills and education as plain text`,
    `- [CV (web page)](${url('/cv/')})`,
    '',
    '## Featured projects',
    '',
    ...featured.map((p) => {
      const name = p.url ? `[${p.name}](${p.url})` : p.name;
      return `- ${name} (${p.org}, ${p.period}): ${p.tagline}`;
    }),
    '',
    '## Blog',
    '',
    ...(posts.length
      ? posts.map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`)
      : ['- No posts yet.']),
    '',
    '## Optional',
    '',
    `- [RSS feed](${url('/rss.xml')})`,
    `- [GitHub](${profile.github})`,
    `- [LinkedIn](${profile.linkedin})`,
    `- Email: ${profile.email}`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
