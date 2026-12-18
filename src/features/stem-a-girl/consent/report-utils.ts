import type {
  ConsentFilters,
  ConsentRecord,
  ConsentExportParams,
} from "./report-types";

export function buildConsentParams(
  filters: ConsentFilters,
): ConsentExportParams {
  const params: ConsentExportParams = {};
  if (filters.search.trim()) params.search = filters.search.trim();
  if (filters.state !== "all") params.state = filters.state;
  return params;
}

// Used only when the API returns an unpaginated array.
export function filterConsentRecords(
  records: ConsentRecord[],
  filters: ConsentFilters,
) {
  const search = filters.search.trim().toLowerCase();
  return records.filter((record) => {
    const matchesSearch =
      !search ||
      [record.name, record.username, record.guardianEmail].some((value) =>
        value?.toLowerCase().includes(search),
      );
    const matchesState =
      filters.state === "all" || record.consentStatus === filters.state;
    return matchesSearch && matchesState;
  });
}

export function formatConsentDate(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function downloadConsentCsv(blob: Blob): void {
  if (!(blob instanceof Blob) || blob.size === 0) {
    throw new Error("No CSV file was returned.");
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "shecode_consent_records.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
