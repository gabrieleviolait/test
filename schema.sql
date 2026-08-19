CREATE TABLE IF NOT EXISTS waitlist (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  consent_at TEXT NOT NULL,
  privacy_version TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'website'
);
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON waitlist(created_at);
