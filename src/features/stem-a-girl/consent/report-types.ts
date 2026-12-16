// API-facing types. Kept separate from the old mock types.
export type ConsentStatus = "PENDING" | "APPROVED" | "DECLINED" | "EXPIRED";
export type AccountStatus = "PENDING_CONSENT" | "ACTIVE" | "INACTIVE";

export interface ConsentRecord {
  key: string;
  name: string;
  username: string;
  age: number | null;
  guardianEmail: string | null;
  consentStatus: ConsentStatus | null;
  accountStatus: AccountStatus | null;
  consentSubmittedAt: string | null;
  course: string | null;
}

export interface ConsentFilters {
  search: string;
  state: ConsentStatus | "all";
}

export const DEFAULT_CONSENT_FILTERS: ConsentFilters = {
  search: "",
  state: "all",
};

export interface ConsentQueryParams {
  search?: string;
  state?: ConsentStatus;
  page?: number;
  limit?: number;
}

export type ConsentExportParams = Omit<ConsentQueryParams, "page" | "limit">;

export interface ConsentPagination {
  page: number;
  total: number;
  pages: number;
}

export interface ConsentReport {
  records: ConsentRecord[];
  // null means a plain list, with no documented pagination metadata.
  pagination: ConsentPagination | null;
}
