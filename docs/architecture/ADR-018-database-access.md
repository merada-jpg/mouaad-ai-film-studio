# ADR-018: PostgreSQL Access Foundation

- **Status:** Accepted for Phase 1 implementation
- **Date:** 2026-12-24

## Decision

Use PostgreSQL through the `pg` driver for the first foundation increment. Keep SQL migrations explicit and versioned. Use a bounded connection pool and parameterized queries. Domain services own query behavior and must scope project access by authenticated owner ID.

## Rationale

This keeps the MVP lightweight, avoids introducing an ORM before the data model stabilizes, and gives explicit control over constraints, transactions, and concurrency.

## Consequences

- Schema evolution is managed through immutable SQL migrations.
- A migration runner records SHA-256 checksums and refuses to run if an applied migration was modified.
- Project updates use optimistic concurrency through `row_version`.
- Authentication/session implementation remains a prerequisite before exposing project service operations through HTTP.
- This decision does not replace the approved PostgreSQL decision in ADR 1.1; it records the concrete access layer selected for Phase 1.
