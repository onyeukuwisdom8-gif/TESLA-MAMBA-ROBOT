// Proxies /api/* on the Pages site to the Railway backend so the
// frontend can talk to the live API on the same origin.
// It also carries /api/__clerk so Clerk sign-in works through the site.

// Set BACKEND_URL in Cloudflare Pages settings to the TESLA MAMBA ROBOT Railway backend.
// No default: never fall back to another broker's live backend.
const BACKEND = "";

export async function onRequest(context: any) {
  const backend = (context.env?.BACKEND_URL || BACKEND).replace(/\/$/, "");
  if (!backend) return new Response(JSON.stringify({error:"BACKEND_URL not configured"}), {status:503, headers:{"content-type":"application/json"}});
  const request = context.request;

  const url = new URL(request.url);

  const target = backend + url.pathname + url.search;

  const headers = new Headers(request.headers);

  headers.delete("host");

  const method = request.method;

  const init: any = { method, headers, redirect: "manual" };

  if (method !== "GET" && method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }

  const res = await fetch(target, init);

  return new Response(res.body, { status: res.status, headers: res.headers });
}
