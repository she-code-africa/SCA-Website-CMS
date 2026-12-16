import { api } from "@/lib/api/client";

import type {
  ParticipantReport,
  ParticipantQueryParams,
  ParticipantExportParams,
} from "./report-types";

const PARTICIPANTS_PATH = "/lms-admin/participants";

// Get participants, summary and pagination
export async function getParticipants(
  params: ParticipantQueryParams = {},
): Promise<ParticipantReport> {
  return api.get<ParticipantReport>(PARTICIPANTS_PATH, {
    params,
  });
}

// Export filtered participants as CSV
export async function exportParticipants(
  params: ParticipantExportParams = {},
): Promise<Blob> {
  return api.get<Blob>(`${PARTICIPANTS_PATH}/export`, {
    params,
    responseType: "blob",
  });
}

// Permanently delete a participant
export async function deleteParticipant(learnerId: string): Promise<null> {
  return api.delete<null>(
    `${PARTICIPANTS_PATH}/${encodeURIComponent(learnerId)}`,
  );
}
