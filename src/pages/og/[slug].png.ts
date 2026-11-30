import type { APIRoute, GetStaticPaths } from 'astro';
import { formatDate, getPublishedPosts } from '../../lib/posts';
import { renderPostOgImage } from '../../lib/og-image';

// One social preview image per post, at /og/<slug>.png.
export const getStaticPaths = (async () => {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { title, date, tags } = props.post.data;
  const png = await renderPostOgImage({ title, date: formatDate(date), tags });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
