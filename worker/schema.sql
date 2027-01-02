CREATE TABLE IF NOT EXISTS counters (
  id TEXT PRIMARY KEY,
  count INTEGER NOT NULL
);

INSERT OR IGNORE INTO counters (id, count) VALUES ('incense', 456);
