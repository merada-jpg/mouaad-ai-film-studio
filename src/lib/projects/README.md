# Project Domain Service

This service is intentionally server-only by usage convention and must only be imported by server components, route handlers, or server actions.

- `ownerId` must originate from a verified authenticated session.
- All reads and writes are scoped by `owner_id`.
- SQL values are parameterized.
- Updates require `row_version` to prevent silent lost updates.
- A missing project and a stale update both return `null` to avoid disclosing cross-owner resource existence.

Authentication is not wired yet. Do not expose these functions through public routes until the session layer is implemented and tested.
