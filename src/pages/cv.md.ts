import type { APIContext } from 'astro';
import { cvMarkdown } from '../lib/cv-markdown';

export function GET(context: APIContext) {
  return new Response(cvMarkdown(context.site!), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
