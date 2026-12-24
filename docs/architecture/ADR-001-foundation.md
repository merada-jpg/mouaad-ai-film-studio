# ADR-001: Foundation Architecture

- **Status:** Accepted
- **Date:** 2026-12-24
- **Scope:** Phase 1 foundation

## Context

MOUAAD AI FILM STUDIO is a bilingual web application for managing cinematic production. The MVP is single-user, uses controlled AI spending, requires explicit human approval, and includes a basic non-destructive editor in a later phase.

## Decision

1. Use Next.js App Router with TypeScript for the web foundation.
2. Use a modular monolith; do not introduce microservices or Kubernetes in the MVP.
3. Use PostgreSQL as the system of record for structured production data.
4. Keep media binaries in object storage and metadata/relationships in PostgreSQL.
5. Keep AI vendors behind provider adapters; provider credentials remain server-side.
6. Run long media operations in background jobs, not in request handlers.
7. Support Arabic RTL and English LTR from the foundation.
8. Preserve immutable asset versions and non-destructive editing operations.
9. Require explicit user approval for consequential or costly AI operations.
10. Apply cost estimation, budget checks, reservation, execution, and settlement before exposing paid AI workflows.

## Consequences

- The initial implementation prioritizes routing, visual foundation, locale direction, and strict TypeScript.
- Authentication, PostgreSQL migrations, authorization, and project services remain subsequent Phase 1 tasks.
- No AI provider integration or media processing is enabled in this initial scaffold.
- This ADR supplements the previously approved ADR 1.1 decisions; it does not replace them.
