import type { PagesFunction } from "@cloudflare/workers-types";
import type { Env } from "../_shared/env";
import { getSessionCookie, verifyJWT } from "../_shared/jwt";

function generateSlug(history: string, position: string, seed: number): string {
  const base = `${position}-${seed}-${history}`;
  let hash = 0;
  for (let i = 0; i < base.length; i++) {
    const char = base.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const suffix = Math.abs(hash).toString(36).slice(0, 8);
  const part = position.toLowerCase();
  return `${part}-${suffix}`;
}

async function slugExists(db: D1Database, slug: string): Promise<boolean> {
  const result = await db
    .prepare("SELECT slug FROM hoopers WHERE slug = ?")
    .bind(slug)
    .first<{ slug: string }>();
  return !!result;
}

async function createUniqueSlug(db: D1Database, history: string, position: string, seed: number): Promise<string> {
  let slug = generateSlug(history, position, seed);
  if (!(await slugExists(db, slug))) return slug;

  let attempt = 1;
  while (attempt < 100) {
    slug = generateSlug(`${history}-${attempt}`, position, seed);
    if (!(await slugExists(db, slug))) return slug;
    attempt++;
  }

  return `${slug}-${Math.random().toString(36).slice(2, 6)}`;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  try {
    const body = await request.json<{
      position: string;
      mode: string;
      seed: number;
      history: string;
      overall: number;
      archetype: string;
      firstName?: string;
      lastName?: string;
      username?: string;
      seasonWins?: number;
      seasonLosses?: number;
      ppg?: number;
      rpg?: number;
      apg?: number;
      championship?: boolean;
      customImage?: string;
    }>();

    const { position, mode, seed, history, overall, archetype, firstName, lastName, username, seasonWins, seasonLosses, ppg, rpg, apg, championship, customImage } = body;

    if (!position || !history || !overall || !archetype) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const slug = await createUniqueSlug(env.DB, history, position, seed);

    // Get user_id and name from JWT cookie if logged in
    let userId: string | null = null;
    let jwtName: string | null = null;
    const token = getSessionCookie(request);
    if (token) {
      const payload = await verifyJWT(token, env.JWT_SECRET);
      if (payload) {
        userId = payload.sub;
        jwtName = payload.name || null;
      }
    }

    // Username = explicit username > JWT name > "Guest" (NOT firstName/lastName, those are the hooper's name)
    const displayName = username || jwtName || "Guest";

    await env.DB
      .prepare(
        "INSERT INTO hoopers (slug, position, mode, seed, history, overall, archetype, first_name, last_name, username, season_wins, season_losses, ppg, rpg, apg, championship, user_id, custom_image, published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)"
      )
      .bind(slug, position, mode, seed, history, overall, archetype, firstName || null, lastName || null, displayName, seasonWins || 0, seasonLosses || 0, ppg || 0, rpg || 0, apg || 0, championship ? 1 : 0, userId, customImage || null)
      .run();

    return new Response(
      JSON.stringify({ slug, success: true }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to save Hooper" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};

export const onRequestPatch: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  try {
    // Get JWT name for fallback
    let jwtName: string | null = null;
    const patchToken = getSessionCookie(request);
    if (patchToken) {
      const patchPayload = await verifyJWT(patchToken, env.JWT_SECRET);
      if (patchPayload) jwtName = patchPayload.name || null;
    }

    const body = await request.json<{
      slug: string;
      firstName?: string;
      lastName?: string;
      username?: string;
      seasonWins?: number;
      seasonLosses?: number;
      ppg?: number;
      rpg?: number;
      apg?: number;
      championship?: boolean;
      customImage?: string;
      playoffsJson?: string;
    }>();

    const { slug, firstName, lastName, username, seasonWins, seasonLosses, ppg, rpg, apg, championship, customImage, playoffsJson } = body;

    if (!slug) {
      return new Response(
        JSON.stringify({ error: "Missing slug" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Build dynamic SET clause based on provided fields
    const updates: (string | number | null)[] = [];
    const setClauses: string[] = [];
    if (firstName !== undefined || lastName !== undefined) {
      setClauses.push("first_name = ?", "last_name = ?");
      updates.push(firstName || null, lastName || null);
    }
    // Update username only if explicitly provided or from JWT name
    if (username !== undefined) {
      const derivedName = username || jwtName || "Guest";
      setClauses.push("username = ?");
      updates.push(derivedName);
    }
    if (seasonWins !== undefined) { setClauses.push("season_wins = ?"); updates.push(seasonWins); }
    if (seasonLosses !== undefined) { setClauses.push("season_losses = ?"); updates.push(seasonLosses); }
    if (ppg !== undefined) { setClauses.push("ppg = ?"); updates.push(ppg); }
    if (rpg !== undefined) { setClauses.push("rpg = ?"); updates.push(rpg); }
    if (apg !== undefined) { setClauses.push("apg = ?"); updates.push(apg); }
    if (championship !== undefined) { setClauses.push("championship = ?"); updates.push(championship ? 1 : 0); }
    // Mark as published when simulation stats are saved
    if (seasonWins !== undefined || seasonLosses !== undefined) { setClauses.push("published = 1"); }
    if (customImage !== undefined) { setClauses.push("custom_image = ?"); updates.push(customImage || null); }
    if (playoffsJson !== undefined) { setClauses.push("playoffs_json = ?"); updates.push(playoffsJson || null); }
    if (setClauses.length === 0) {
      return new Response(
        JSON.stringify({ error: "No fields to update" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    updates.push(slug);

    await env.DB
      .prepare(`UPDATE hoopers SET ${setClauses.join(", ")} WHERE slug = ?`)
      .bind(...updates)
      .run();

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to update Hooper" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env, request } = context;
  const url = new URL(request.url);

  const limit = Math.min(parseInt(url.searchParams.get("limit") || "50") || 50, 500);
  const offset = parseInt(url.searchParams.get("offset") || "0");
  const mode = url.searchParams.get("mode"); // "classic" | "blind" | null = all

  try {
    let query = "SELECT slug, position, mode, overall, archetype, first_name, last_name, username, season_wins, season_losses, ppg, rpg, apg, championship, custom_image, playoffs_json, created_at FROM hoopers WHERE published = 1";
    const bindings: (string | number)[] = [];

    if (mode && (mode === "classic" || mode === "blind" || mode === "chaos")) {
      query += " AND mode = ?";
      bindings.push(mode);
    }

    query += " ORDER BY overall DESC, created_at DESC LIMIT ? OFFSET ?";
    bindings.push(limit, offset);

    const stmt = env.DB.prepare(query).bind(...bindings);
    const { results } = await stmt.all<{
      slug: string;
      position: string;
      mode: string;
      overall: number;
      archetype: string;
      first_name: string | null;
      last_name: string | null;
      username: string;
      season_wins: number;
      season_losses: number;
      ppg: number;
      rpg: number;
      apg: number;
      championship: number;
      custom_image: string | null;
      playoffs_json: string | null;
      created_at: string;
    }>();

    // Get total count for pagination
    let countQuery = "SELECT COUNT(*) as total FROM hoopers WHERE published = 1";
    const countBindings: string[] = [];
    if (mode && (mode === "classic" || mode === "blind" || mode === "chaos")) {
      countQuery += " AND mode = ?";
      countBindings.push(mode);
    }
    const countResult = await env.DB.prepare(countQuery).bind(...countBindings).first<{ total: number }>();
    const total = countResult?.total || 0;

    return new Response(
      JSON.stringify({ hoopers: results || [], total, limit, offset }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=60",
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to fetch Hoopers" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
