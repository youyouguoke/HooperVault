import type { Env as SiteEnv } from "../../_shared/env";

interface Env {
  DB?: SiteEnv["DB"];
}

// No caching anywhere: not in the browser and not at the Cloudflare edge,
// so a changed analyticsTags row is returned on the next request.
const jsonHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "CDN-Cache-Control": "no-store",
};

function emptySettings(): Response {
  return new Response(JSON.stringify({ analyticsTags: null }), {
    status: 200,
    headers: jsonHeaders,
  });
}

export async function onRequestGet({ env }: { env: Env }): Promise<Response> {
  if (!env.DB) return emptySettings();

  try {
    const row = await env.DB.prepare(
      "SELECT value FROM site_settings WHERE key = ?"
    )
      .bind("analyticsTags")
      .first<{ value: string }>();

    if (!row?.value) return emptySettings();

    const analyticsTags = JSON.parse(row.value);
    return new Response(JSON.stringify({ analyticsTags }), {
      status: 200,
      headers: jsonHeaders,
    });
  } catch {
    return emptySettings();
  }
}
