// src/features/stem-a-girl/participants/api.ts

import { api, stemApi } from "@/lib/api/client";

import type {
  ParticipantReport,
  ParticipantQueryParams,
  ParticipantExportParams,
} from "./report-types";

// Proposed RBAC proxy endpoint.
// Replace this with the actual endpoint provided
// by the backend developer.
const PARTICIPANTS_PATH = "/stem-a-girl/participants";

// Get participants, summary and pagination

export async function getParticipants(
  params: ParticipantQueryParams = {},
): Promise<ParticipantReport> {
  return api.get<ParticipantReport>(PARTICIPANTS_PATH, {
    params,
  });
}

// Export all matching participants

export async function exportParticipants(
  params: ParticipantExportParams = {},
): Promise<Blob> {
  return api.get<Blob>(`${PARTICIPANTS_PATH}/export`, {
    params,
    responseType: "blob",
  });
}

// Delete a participant

export async function deleteParticipant(learnerId: string): Promise<null> {
  return api.delete<null>(
    `${PARTICIPANTS_PATH}/${encodeURIComponent(learnerId)}`,
  );
}

// Retained in case another page still uses it

export async function getSAGUsers() {
  return stemApi.get("/users");
}
