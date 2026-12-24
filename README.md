# MOUAAD AI FILM STUDIO

A bilingual, human-in-the-loop cinematic production workspace.

## Product principles

- **Hybrid Cinema** visual identity: cinematic dark surfaces with restrained bronze accents.
- **Arabic and English** with real RTL/LTR layout support.
- **Human approval first:** AI may propose; the system validates; the user reviews and approves.
- **Controlled costs:** expensive operations must be estimated and approved before execution.
- **Single-user MVP:** project ownership is explicit, with a path to future collaboration.
- **Non-destructive production:** source assets remain immutable; edits are represented as versions and operations.

## Current phase

**Phase 1 — Foundation Implementation**

Initial repository scaffold only. Authentication, database migrations, project services, and automated tests are not yet implemented.

## Planned stack

- Next.js App Router + TypeScript
- Tailwind CSS
- PostgreSQL
- Provider adapters for AI services
- Background jobs for long-running media tasks
- Object storage for media assets

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

Copy `.env.example` to `.env.local` when configuring local services. Never commit secrets.

## Architecture decisions

See `docs/architecture/ADR-001-foundation.md`. Changes to approved product or architecture decisions must be recorded as new ADRs rather than silently replacing prior decisions.
