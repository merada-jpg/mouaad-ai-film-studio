# Foundation Database Schema

## Scope

Migration `0001_foundation.sql` establishes only the identity and project foundation:

- `users`: application identities; normalized email uniqueness is enforced by a unique lower-case index.
- `sessions`: opaque session token hashes only; raw session tokens must never be stored.
- `projects`: owner-scoped projects with status, locale, and optimistic concurrency version.
- `audit_logs`: append-oriented security and business event records.

Production assets, scripts, shots, budgets, approvals, editor timelines, and export jobs remain in later migrations. This is an incremental implementation of the approved Schema 1.1, not a replacement for it.

## Migration policy

1. Never edit an already-applied migration.
2. Add a new sequential SQL file for every schema change.
3. Migrations run under a PostgreSQL advisory lock.
4. Each migration and its checksum record are committed in one transaction.
5. A checksum mismatch stops deployment and requires a forward migration.
6. Take and verify a database backup before production migrations.

## Security requirements

- Every project query must scope by both project ID and authenticated owner ID.
- A UUID is an identifier, not an authorization mechanism.
- Never accept `owner_id` from an untrusted client payload.
- Use parameterized SQL; never interpolate user input into SQL text.
- Store only a cryptographic hash of opaque session tokens.
- Keep database credentials server-side and out of source control.
- Use a least-privilege application database role in deployment.
- Audit metadata must not contain passwords, tokens, API keys, or raw sensitive media.

## Concurrency

`projects.row_version` supports optimistic concurrency. Updates should include the version read by the client and increment it atomically; a zero-row update indicates a stale write.

## Known deployment boundary

The migration runner expects PostgreSQL and `DATABASE_URL`. It has not been executed against a live database in this repository yet. RLS and database-role provisioning are intentionally deferred until the managed database provider and role model are selected; server-side ownership checks are mandatory regardless.
