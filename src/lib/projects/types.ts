import type { QueryResultRow } from "pg";

export type ProjectStatus = "draft" | "active" | "archived";
export type AppLocale = "ar" | "en";

export interface ProjectRecord extends QueryResultRow {
  id: string;
  owner_id: string;
  name: string;
  description: string | null;
  status: ProjectStatus;
  default_locale: AppLocale;
  row_version: number;
  created_at: Date;
  updated_at: Date;
  archived_at: Date | null;
}

export interface CreateProjectInput {
  name: string;
  description?: string | null;
  defaultLocale?: AppLocale;
}

export interface UpdateProjectInput {
  name?: string;
  description?: string | null;
  status?: ProjectStatus;
  defaultLocale?: AppLocale;
}
