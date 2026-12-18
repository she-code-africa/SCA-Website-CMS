import { api } from "@/lib/api/client";
import type {
  AccountStatus,
  ConsentExportParams,
  ConsentPagination,
  ConsentQueryParams,
  ConsentRecord,
  ConsentReport,
  ConsentStatus,
} from "./report-types";

const CONSENTS_PATH = "/lms-admin/consents";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asText(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value : null;
}

function asInteger(value: unknown): number | null {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? value
    : null;
}

function readConsentStatus(value: unknown): ConsentStatus | null {
  const status = asText(value)?.toUpperCase();
  if (
    status === "PENDING" ||
    status === "APPROVED" ||
    status === "DECLINED" ||
    status === "EXPIRED"
  )
    return status;
  return null;
}

function readAccountStatus(value: unknown): AccountStatus | null {
  const raw = isRecord(value) ? value.status : value;
  const status = asText(raw)?.toUpperCase();
  if (
    status === "PENDING_CONSENT" ||
    status === "ACTIVE" ||
    status === "INACTIVE"
  )
    return status;
  return null;
}

// The previous Swagger documented state, Account and createdAt.
// Also accept common reporting aliases until the new response is confirmed.
function normalizeConsent(value: unknown, index: number): ConsentRecord {
  if (!isRecord(value))
    throw new Error("Invalid consent record returned by the API.");
  const name = asText(value.name);
  const username = asText(value.username);
  const submittedAt =
    asText(value.consentSubmittedAt) ?? asText(value.createdAt);
  const key =
    asText(value.consentId) ??
    asText(value._id) ??
    asText(value.id) ??
    `${username ?? asText(value.learnerId) ?? "record"}-${submittedAt ?? "unknown"}-${index}`;
  return {
    key,
    name: name ?? "—",
    username: username ?? "—",
    age: asInteger(value.age),
    guardianEmail: asText(value.guardianEmail),
    consentStatus: readConsentStatus(value.state ?? value.consentStatus),
    accountStatus: readAccountStatus(
      value.Account ??
        value.accountStatus ??
        value.account_status ??
        value.account,
    ),
    consentSubmittedAt: submittedAt,
    course: asText(value.course),
  };
}

function readPagination(
  value: unknown,
  fallbackPage: number,
  limit: number,
): ConsentPagination | null {
  if (!isRecord(value)) return null;
  const total = asInteger(value.total) ?? asInteger(value.totalRecords);
  const pages = asInteger(value.pages) ?? asInteger(value.totalPages);
  const page =
    asInteger(value.page) ?? asInteger(value.currentPage) ?? fallbackPage;
  if (total === null) return null;
  return {
    page: Math.max(1, page),
    total,
    pages: Math.max(1, pages ?? Math.ceil(total / limit)),
  };
}

function normalizeReport(
  response: unknown,
  params: ConsentQueryParams,
): ConsentReport {
  const page = params.page ?? 1;
  const limit = params.limit ?? 10;
  if (Array.isArray(response)) {
    return { records: response.map(normalizeConsent), pagination: null };
  }
  if (!isRecord(response))
    throw new Error("Unexpected consent report response.");
  const body = isRecord(response.data) ? response.data : response;
  const rows =
    body.consents ?? body.records ?? body.data ?? body.consentRecords;
  if (!Array.isArray(rows))
    throw new Error("Consent report did not contain a records array.");
  return {
    records: rows.map(normalizeConsent),
    pagination: readPagination(
      body.pagination ?? response.pagination ?? body,
      page,
      limit,
    ),
  };
}

export async function getConsentRecords(
  params: ConsentQueryParams = {},
): Promise<ConsentReport> {
  const response = await api.get<unknown>(CONSENTS_PATH, { params });
  return normalizeReport(response, params);
}

export async function exportConsentRecords(
  params: ConsentExportParams = {},
): Promise<Blob> {
  const response = await api.get<Blob>(`${CONSENTS_PATH}/export`, {
    params,
    responseType: "blob",
  });
  if (!(response instanceof Blob) || response.size === 0) {
    throw new Error("No CSV file was returned.");
  }
  if (response.type.includes("json")) {
    throw new Error("The export endpoint returned JSON instead of a CSV file.");
  }
  return response;
}
