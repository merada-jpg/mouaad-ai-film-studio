-- MOUAAD AI FILM STUDIO — foundation schema
-- PostgreSQL 15+ recommended. Apply through scripts/migrate.mjs.
BEGIN;

CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL,
  display_name TEXT NOT NULL,
  password_hash TEXT,
  email_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT users_email_nonempty CHECK (length(trim(email)) BETWEEN 3 AND 320),
  CONSTRAINT users_display_name_nonempty CHECK (length(trim(display_name)) BETWEEN 1 AND 120)
);

CREATE UNIQUE INDEX users_email_lower_uq ON users (lower(email));

CREATE TABLE sessions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ,
  CONSTRAINT sessions_token_hash_hex CHECK (token_hash ~ '^[a-f0-9]{64}$')
);

CREATE INDEX sessions_user_id_idx ON sessions(user_id);
CREATE INDEX sessions_expires_at_idx ON sessions(expires_at);

CREATE TABLE projects (
  id UUID PRIMARY KEY,
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  default_locale TEXT NOT NULL DEFAULT 'ar',
  row_version INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  archived_at TIMESTAMPTZ,
  CONSTRAINT projects_name_nonempty CHECK (length(trim(name)) BETWEEN 1 AND 160),
  CONSTRAINT projects_status_valid CHECK (status IN ('draft', 'active', 'archived')),
  CONSTRAINT projects_locale_valid CHECK (default_locale IN ('ar', 'en')),
  CONSTRAINT projects_row_version_positive CHECK (row_version > 0)
);

CREATE INDEX projects_owner_updated_idx ON projects(owner_id, updated_at DESC, id);
CREATE INDEX projects_owner_status_idx ON projects(owner_id, status);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY,
  actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id UUID,
  request_id TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT audit_action_nonempty CHECK (length(trim(action)) BETWEEN 1 AND 120),
  CONSTRAINT audit_resource_type_nonempty CHECK (length(trim(resource_type)) BETWEEN 1 AND 80),
  CONSTRAINT audit_metadata_object CHECK (jsonb_typeof(metadata) = 'object')
);

CREATE INDEX audit_logs_actor_created_idx ON audit_logs(actor_user_id, created_at DESC);
CREATE INDEX audit_logs_project_created_idx ON audit_logs(project_id, created_at DESC);

CREATE FUNCTION set_updated_at() RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_set_updated_at
  BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER projects_set_updated_at
  BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION set_updated_at();

COMMIT;
