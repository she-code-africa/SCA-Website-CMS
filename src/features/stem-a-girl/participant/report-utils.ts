// src/features/stem-a-girl/participants/report-utils.ts

import type {
  ParticipantFilters,
  ParticipantQueryParams,
} from "./report-types";

export function buildParticipantParams(
  filters: ParticipantFilters,
): ParticipantQueryParams {
  const params: ParticipantQueryParams = {
    sortBy: "enrolledAt",
    sortOrder: "desc",
    activeWithinDays: 30,
  };

  if (filters.search.trim()) {
    params.search = filters.search.trim();
  }

  if (filters.course !== "all") {
    params.course = filters.course;
  }

  if (filters.country.trim()) {
    params.country = filters.country.trim();
  }

  if (filters.status !== "all") {
    params.participantStatus = filters.status;
  }

  // Convert age range to minimum and maximum ages

  if (filters.age !== "all") {
    const [min, max] = filters.age.split("-").map(Number);

    if (
      Number.isFinite(min) &&
      Number.isFinite(max) &&
      min >= 0 &&
      max <= 120 &&
      min <= max
    ) {
      params.ageMin = min;
      params.ageMax = max;
    }
  }

  // Enrollment date filters

  const now = new Date();

  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);

  switch (filters.enrolled) {
    case "today": {
      params.enrolledFrom = startOfToday.toISOString();
      params.enrolledTo = now.toISOString();
      break;
    }

    case "7d": {
      const from = new Date(startOfToday);
      from.setDate(from.getDate() - 6);

      params.enrolledFrom = from.toISOString();
      params.enrolledTo = now.toISOString();
      break;
    }

    case "30d": {
      const from = new Date(startOfToday);
      from.setDate(from.getDate() - 29);

      params.enrolledFrom = from.toISOString();
      params.enrolledTo = now.toISOString();
      break;
    }

    case "quarter": {
      const quarterStartMonth = Math.floor(now.getMonth() / 3) * 3;

      const from = new Date(now.getFullYear(), quarterStartMonth, 1);

      params.enrolledFrom = from.toISOString();
      params.enrolledTo = now.toISOString();
      break;
    }

    case "custom": {
      if (filters.dateFrom) {
        const from = new Date(`${filters.dateFrom}T00:00:00`);

        if (!Number.isNaN(from.getTime())) {
          params.enrolledFrom = from.toISOString();
        }
      }

      if (filters.dateTo) {
        const to = new Date(`${filters.dateTo}T23:59:59.999`);

        if (!Number.isNaN(to.getTime())) {
          params.enrolledTo = to.toISOString();
        }
      }

      break;
    }
  }

  return params;
}

export function formatParticipantDate(
  value: string | null | undefined,
): string {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function downloadParticipantCsv(blob: Blob): void {
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "shecode_participants.csv";

  document.body.appendChild(link);

  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
