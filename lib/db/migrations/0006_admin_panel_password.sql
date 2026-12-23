-- Admin panel password lock: the salted scrypt hash lives in admin_settings
-- under key 'admin_panel_password'. Guarantee one row per settings key so
-- the password record can never be duplicated. Idempotent.
DELETE FROM "admin_settings" a
USING "admin_settings" b
WHERE a."key" IS NOT NULL
  AND a."key" = b."key"
  AND (a."updated_at", a."id") < (b."updated_at", b."id");

CREATE UNIQUE INDEX IF NOT EXISTS "admin_settings_key_unique"
  ON "admin_settings" ("key")
  WHERE "key" IS NOT NULL;
