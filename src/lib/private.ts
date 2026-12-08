// Client side of the private blog (/private/). Posts and their assets live in Supabase, behind
// Row Level Security: only allowlisted readers can read them. The keys below are public by design;
// see supabase/schema.sql for what they can reach.
import { createClient, type Session } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://noxvodljurzkturaivpc.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_c-UlYcxAqHaX52hy3WjGww_5STZVxRc';
export const BUCKET = 'private-posts';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    // Implicit, not PKCE: the sign-in link is often opened on another device (the phone),
    // which has no PKCE verifier.
    flowType: 'implicit',
    persistSession: true,
    detectSessionInUrl: true,
    autoRefreshToken: true,
  },
});

export type PostSummary = {
  slug: string;
  title: string;
  description: string | null;
  date: string;
  tags: string[];
};

export type Post = PostSummary & { html: string | null; updated: string | null };

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const getSession = async (): Promise<Session | null> => (await supabase.auth.getSession()).data.session;

/** True when the URL carries the result of a sign-in link (tokens or an error) in its hash. */
export const hasAuthHash = () => /(^|[#&])(access_token|error_description)=/.test(location.hash);

const LAST_EMAIL = 'private-blog-email';
export const lastEmail = () => {
  try {
    return localStorage.getItem(LAST_EMAIL) ?? '';
  } catch {
    return '';
  }
};
export const rememberEmail = (email: string) => {
  try {
    localStorage.setItem(LAST_EMAIL, email);
  } catch {}
};

/** Shows exactly one of the elements marked data-view, by name. */
export const showView = (name: string) => {
  for (const el of document.querySelectorAll<HTMLElement>('[data-view]')) el.hidden = el.dataset.view !== name;
};

/** Friendlier text for the errors a reader is likely to meet. */
export const errorText = (e: unknown) => {
  const message = e instanceof Error ? e.message : typeof e === 'object' && e && 'message' in e ? String(e.message) : String(e);
  if (/rate limit|too many/i.test(message)) return 'Too many emails for now. Wait a few minutes and try again.';
  if (/signups not allowed|user not found/i.test(message)) return 'This email cannot read private posts.';
  if (/expired|invalid/i.test(message)) return 'That code is wrong or has expired.';
  return message;
};
