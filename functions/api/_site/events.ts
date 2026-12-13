import type { PagesFunction } from "@cloudflare/workers-types";
import type { Env } from "../../_shared/env";

interface EventBody {
  name?: unknown;
  path?: unknown;
  props?: unknown;
  occurredAt?: unknown;
  sid?: unknown;
}

const NAME_RE = /^[a-z][a-z0-9_]{1,39}$/;

// Only the Worker's own code writes these, with an "evs_" id.
const WORKER_ONLY = new Set(["purchase", "refund", "checkout_started", "checkout_completed"]);

const JSON_HEADERS = { "Content-Type": "application/json" };

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

/** "evt_" + 16 lowercase hex characters. */
function eventId(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let hex = "";
  for (const b of bytes) hex += b.toString(16).padStart(2, "0");
  return "evt_" + hex;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: EventBody;
  try {
    body = (await request.json()) as EventBody;
  } catch {
    return json(400, { error: "Invalid JSON" });
  }

  const name = typeof body.name === "string" ? body.name : "";
  const path = typeof body.path === "string" ? body.path : "";

  if (!NAME_RE.test(name)) {
    return json(400, { error: "Invalid name" });
  }
  if (WORKER_ONLY.has(name)) {
    return json(400, { error: "Reserved event name" });
  }
  if (!path || path.length > 2048) {
    return json(400, { error: "Invalid path" });
  }

  // props: a JSON object of a few short values, never what the visitor typed.
  let props: Record<string, unknown> = {};
  if (body.props !== undefined && body.props !== null) {
    if (typeof body.props !== "object" || Array.isArray(body.props)) {
      return json(400, { error: "Invalid props" });
    }
    props = body.props as Record<string, unknown>;
  }

  // occurred_at is the Worker's ISO time; a client-sent time is not trusted.
  const occurredAt = new Date().toISOString();

  // sid: only in "session" mode after consent; empty otherwise.
  const sid = typeof body.sid === "string" ? body.sid : "";

  try {
    await env.DB.prepare(
      "INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)"
    )
      .bind(eventId(), name, path, JSON.stringify(props), occurredAt, sid)
      .run();
  } catch (error) {
    console.error("[site-events] insert failed", error);
    return json(500, { error: "Failed to store event" });
  }

  return json(200, { ok: true });
};

export const onRequest: PagesFunction<Env> = async ({ request }) => {
  if (request.method === "POST") return new Response(null, { status: 404 });
  return json(405, { error: "Method not allowed" });
};
