-- Shipsite measurement: anonymous site events and owner analytics settings
-- Run: wrangler d1 execute hoopervault-db --remote --file migrations/0013_shipsite_events.sql

CREATE TABLE IF NOT EXISTS shipsite_events (
  id TEXT PRIMARY KEY,          -- "evt_" + 16 lowercase hex characters
  name TEXT,                    -- ^[a-z][a-z0-9_]{1,39}$
  path TEXT,                    -- the page the event happened on
  props TEXT,                   -- JSON object of a few short values
  occurred_at TEXT,             -- Worker's ISO time
  sid TEXT                      -- visit id in "session" mode after consent, empty otherwise
);

CREATE INDEX IF NOT EXISTS idx_shipsite_events_occurred_at ON shipsite_events(occurred_at);

-- Site-level settings (key/value)
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT
);

-- Analytics tags, written once; rendered only on production builds
INSERT OR REPLACE INTO site_settings (key, value) VALUES (
  'analyticsTags',
  '{"ga4":"G-YCFDTDKMTQ","clarity":"zrc7lh4bm0","cloudflare":"1d7a053de4a4483b8bc0045bb96e11e0","gtm":"GTM-5JQ7RFGQ","plausible":{"src":"https://plausible.shipsolo.io/js/script.js","domain":"hoopervault.com"}}'
);
