// PREPARED, NOT DEPLOYED. Read-only, allow-listed endpoint for the public project directory.
// Reads a view that exposes only public columns. The service-role key is a server-side secret
// (Edge Function environment), never in the browser. Deploying this is a production change that needs owner approval.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const ALLOWED_COLUMNS = 'repo,category,lifecycle,deploy_url,repo_url';
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, OPTIONS', 'content-type': 'application/json' };

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (req.method !== 'GET') return new Response(JSON.stringify({ error: 'method not allowed' }), { status: 405, headers: cors });
  const url = Deno.env.get('SUPABASE_URL');
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) return new Response(JSON.stringify({ error: 'not configured' }), { status: 500, headers: cors });
  const db = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await db.schema('ecosystem_public').from('projects_public').select(ALLOWED_COLUMNS).limit(500);
  if (error) return new Response(JSON.stringify({ error: 'upstream error' }), { status: 502, headers: cors });
  return new Response(JSON.stringify({ projects: data }), { headers: { ...cors, 'cache-control': 'public, max-age=300' } });
});
