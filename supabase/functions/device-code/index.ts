// Gives a signed-in reader a 6-digit code to sign in on another device.
//
// The sign-in email holds only a link (custom email templates need custom SMTP). The link signs in
// whichever device opens it, usually the phone. /private/auth on that device calls this function,
// and the code it returns is typed on the device that asked for the email (verifyOtp, type "email").
//
// Deployed with verify_jwt = false: the project's new API keys are not JWTs, so the caller is
// checked here instead, against Supabase Auth and the reader list.
import {createClient} from 'npm:@supabase/supabase-js@2';

const url = Deno.env.get('SUPABASE_URL')!;
const publishableKey = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS')!)['default'];
const secretKey = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')!)['default'];

const cors = {
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
	'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (status: number, data: unknown) =>
	new Response(JSON.stringify(data), {status, headers: {...cors, 'Content-Type': 'application/json'}});

Deno.serve(async (req) => {
	if (req.method === 'OPTIONS') return new Response(null, {headers: cors});
	if (req.method !== 'POST') return json(405, {error: 'Use POST.'});

	const authorization = req.headers.get('Authorization') ?? '';
	const token = authorization.replace(/^Bearer\s+/i, '');
	if (!token || token.startsWith('sb_')) return json(401, {error: 'Sign in first.'});

	// The caller's own client: the reader check runs under their session and RLS.
	const asCaller = createClient(url, publishableKey, {
		global: {headers: {Authorization: `Bearer ${token}`}},
		auth: {persistSession: false},
	});
	const {data: userData, error: userError} = await asCaller.auth.getUser(token);
	const email = userData?.user?.email;
	if (userError || !email) return json(401, {error: 'Your session has expired. Sign in again.'});
	const {data: isReader, error: readerError} = await asCaller.rpc('is_private_reader');
	if (readerError) return json(500, {error: readerError.message});
	if (!isReader) return json(403, {error: 'This account cannot read private posts.'});

	// A fresh one-time code for the same account. Nothing is emailed: the code goes back to the caller.
	const admin = createClient(url, secretKey, {auth: {persistSession: false}});
	const {data, error} = await admin.auth.admin.generateLink({type: 'magiclink', email});
	const code = data?.properties?.email_otp;
	if (error || !code) return json(500, {error: error?.message ?? 'Could not create a code.'});

	return json(200, {email, code});
});
