-- Shipsite measurement: analytics tags stored in the site's own D1 settings
-- Run: wrangler d1 execute hoopervault-db --remote --file migrations/0014_analytics_tags.sql

-- Site-level settings (key/value); safe if 0013 already created it
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT
);

-- Analytics tags, written once; read by functions/api/_site/settings.ts (D1 binding DB)
-- and rendered only on production builds
INSERT OR REPLACE INTO site_settings (key, value) VALUES (
  'analyticsTags',
  '{"ga4":"G-YCFDTDKMTQ","clarity":"zrc7lh4bm0","cloudflare":"1d7a053de4a4483b8bc0045bb96e11e0","gtm":"GTM-5JQ7RFGQ","plausible":{"src":"https://plausible.shipsolo.io/js/script.js","domain":"hoopervault.com"}}'
);
