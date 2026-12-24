import { randomUUID } from "node:crypto";
import { query } from "@/lib/db/pool";
import type {
  AppLocale,
  CreateProjectInput,
  ProjectRecord,
  ProjectStatus,
  UpdateProjectInput,
} from "./types";

const PROJECT_COLUMNS = `
  id, owner_id, name, description, status, default_locale,
  row_version, created_at, updated_at, archived_at
`;

function cleanName(value: string): string {
  const name = value.trim();
  if (name.length < 1 || name.length > 160) {
    throw new Error("Project name must contain between 1 and 160 characters.");
  }
  return name;
}

function cleanDescription(value: string | null | undefined): string | null {
  if (value == null) return null;
  const description = value.trim();
  if (description.length > 5000) {
    throw new Error("Project description must not exceed 5000 characters.");
  }
  return description || null;
}

function cleanLocale(value: AppLocale | undefined): AppLocale {
  if (value === undefined) return "ar";
  if (value !== "ar" && value !== "en") {
    throw new Error("Unsupported project locale.");
  }
  return value;
}

function cleanStatus(value: ProjectStatus): ProjectStatus {
  if (!["draft", "active", "archived"].includes(value)) {
    throw new Error("Unsupported project status.");
  }
  return value;
}

/**
 * ownerId must come from the authenticated server-side session.
 * Never pass a client-supplied owner ID into this service.
 */
export async function createProject(
  ownerId: string,
  input: CreateProjectInput,
): Promise<ProjectRecord> {
  const id = randomUUID();
  const name = cleanName(input.name);
  const description = cleanDescription(input.description);
  const locale = cleanLocale(input.defaultLocale);

  const result = await query<ProjectRecord>(
    `INSERT INTO projects (id, owner_id, name, description, default_locale)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${PROJECT_COLUMNS}`,
    [id, ownerId, name, description, locale],
  );
  return result.rows[0];
}

export async function listProjects(
  ownerId: string,
  options: { limit?: number; offset?: number } = {},
): Promise<ProjectRecord[]> {
  const limit = Math.min(Math.max(Math.trunc(options.limit ?? 20), 1), 100);
  const offset = Math.max(Math.trunc(options.offset ?? 0), 0);

  const result = await query<ProjectRecord>(
    `SELECT ${PROJECT_COLUMNS}
     FROM projects
     WHERE owner_id = $1 AND status <> 'archived'
     ORDER BY updated_at DESC, id DESC
     LIMIT $2 OFFSET $3`,
    [ownerId, limit, offset],
  );
  return result.rows;
}

export async function getProject(
  ownerId: string,
  projectId: string,
): Promise<ProjectRecord | null> {
  const result = await query<ProjectRecord>(
    `SELECT ${PROJECT_COLUMNS}
     FROM projects
     WHERE id = $1 AND owner_id = $2`,
    [projectId, ownerId],
  );
  return result.rows[0] ?? null;
}

/**
 * Returns null for both missing and stale records to avoid leaking resource
 * existence across owner boundaries. rowVersion is the version last read.
 */
export async function updateProject(
  ownerId: string,
  projectId: string,
  rowVersion: number,
  input: UpdateProjectInput,
): Promise<ProjectRecord | null> {
  if (!Number.isSafeInteger(rowVersion) || rowVersion < 1) {
    throw new Error("A valid project version is required.");
  }

  const assignments: string[] = [];
  const values: unknown[] = [];
  const add = (column: string, value: unknown) => {
    values.push(value);
    assignments.push(`${column} = $${values.length}`);
  };

  if (input.name !== undefined) add("name", cleanName(input.name));
  if (input.description !== undefined) add("description", cleanDescription(input.description));
  if (input.status !== undefined) {
    const status = cleanStatus(input.status);
    add("status", status);
    if (status === "archived") assignments.push("archived_at = NOW()");
    if (status !== "archived") assignments.push("archived_at = NULL");
  }
  if (input.defaultLocale !== undefined) {
    add("default_locale", cleanLocale(input.defaultLocale));
  }

  if (assignments.length === 0) {
    return getProject(ownerId, projectId);
  }

  assignments.push("row_version = row_version + 1");
  values.push(projectId, ownerId, rowVersion);

  const result = await query<ProjectRecord>(
    `UPDATE projects
     SET ${assignments.join(", ")}
     WHERE id = $${values.length - 2}
       AND owner_id = $${values.length - 1}
       AND row_version = $${values.length}
     RETURNING ${PROJECT_COLUMNS}`,
    values,
  );
  return result.rows[0] ?? null;
}
