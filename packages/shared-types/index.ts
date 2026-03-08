export type UserRole = "org_admin" | "mechanic" | "ia" | "read_only";

export type AircraftStatus = "active" | "inactive" | "sold";

export interface Aircraft {
  id: string;
  tailNumber: string;
  manufacturer: string;
  model: string;
  status: AircraftStatus;
}