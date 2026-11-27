// Optional Cloudflare Worker: lets visitors use the studio's AI features without
// their own API key. Your key stays secret on Cloudflare; the site only knows the URL.
//
// Deploy: Cloudflare dashboard → Workers → Create → paste this file →
//   Settings → Variables → add secret ANTHROPIC_API_KEY, and set ALLOWED_ORIGIN
//   to your site, e.g. https://yourname.github.io
// Then open the studio → Settings → "proxy URL" → paste the worker URL.
// Set a monthly spend limit on the key in the Anthropic Console: anyone who can
// load your site can spend from it.

const MODELS = new Set(['claude-haiku-5-5', 'claude-sonnet-5-5', 'claude-opus-5-5']);

export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin') || '';
    const allowed = env.ALLOWED_ORIGIN || '';
    const cors = {
      'access-control-allow-origin': allowed || origin,
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });
    if (allowed && origin !== allowed) return new Response('Forbidden', { status: 403, headers: cors });

    let body;
    try { body = await req.json(); } catch { return new Response('Bad JSON', { status: 400, headers: cors }); }
    const payload = {
      model: MODELS.has(body.model) ? body.model : 'claude-sonnet-5-5',
      max_tokens: Math.min(Number(body.max_tokens) || 2000, 8000),
      messages: Array.isArray(body.messages) ? body.messages.slice(0, 4) : [],
    };
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(payload),
    });
    return new Response(await r.text(), {
      status: r.status,
      headers: { ...cors, 'content-type': 'application/json' },
    });
  },
};
