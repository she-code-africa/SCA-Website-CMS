// src/features/stem-a-girl/participants/report-types.ts

export type AccountStatus = "PENDING_CONSENT" | "ACTIVE" | "INACTIVE";

export type ParticipantStatus =
  | "PENDING_CONSENT"
  | "NOT_ENROLLED"
  | "ACTIVE"
  | "INACTIVE"
  | "COMPLETED";

export type LearningStatus =
  | "NOT_ENROLLED"
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED";

export type ActivityStatus = "ACTIVE" | "INACTIVE";

export type ConsentStatus =
  | "NOT_REQUIRED"
  | "PENDING"
  | "APPROVED"
  | "DECLINED"
  | "EXPIRED";

export interface ParticipantRow {
  learnerId: string;
  name: string;
  username: string;
  email: string;
  age: number | null;
  country: string | null;
  registeredAt: string;

  accountStatus: AccountStatus;
  participantStatus: ParticipantStatus;

  courseId: string | null;
  course: string | null;
  courseSlug: string | null;

  enrolledAt: string | null;
  learningStatus: LearningStatus;
  progressPercent: number;

  learningActivityStatus: ActivityStatus;
  lastLearningActivityAt: string | null;

  lastOpenedLessonId: string | null;
  lastOpenedLessonTitle: string | null;
  lastOpenedModuleTitle: string | null;

  completedAt: string | null;
  certificateIssued: boolean;

  isMinor: boolean;
  guardianEmail: string | null;
  consentStatus: ConsentStatus;
  consentUpdatedAt: string | null;
}

export interface ParticipantCourseMetric {
  courseId: string;
  course: string;
  courseSlug: string;
  enrollments: number;
  completedEnrollments: number;
  activeLearners: number;
  completionRate: number;
}

export interface ParticipantSummary {
  registeredUsers: number;
  enrolledLearners: number;
  activeLearners: number;
  completedEnrollments: number;
  completionRate: number;
  certificatesIssued: number;
  certificateDownloads: number;
  activeWithinDays: number;
  dropOffPoint: Record<string, unknown> | null;
  courseMetrics: ParticipantCourseMetric[];
}

export interface ParticipantPagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface ParticipantReport {
  summary: ParticipantSummary;
  pagination: ParticipantPagination;
  participants: ParticipantRow[];
}

// Backend query parameters

export interface ParticipantQueryParams {
  course?: string;
  search?: string;
  country?: string;

  participantStatus?: ParticipantStatus;
  accountStatus?: AccountStatus;
  learningStatus?: LearningStatus;
  activityStatus?: ActivityStatus;
  consentStatus?: ConsentStatus;

  ageMin?: number;
  ageMax?: number;

  enrolledFrom?: string;
  enrolledTo?: string;

  page?: number;
  limit?: number;

  activeWithinDays?: number;

  sortBy?:
    | "name"
    | "age"
    | "country"
    | "course"
    | "enrolledAt"
    | "progressPercent"
    | "lastLearningActivityAt"
    | "completedAt";

  sortOrder?: "asc" | "desc";
}

export type ParticipantExportParams = Omit<
  ParticipantQueryParams,
  "page" | "limit"
>;

// Frontend filter types

export type EnrolledPreset =
  | "any"
  | "today"
  | "7d"
  | "30d"
  | "quarter"
  | "custom";

export interface ParticipantFilters {
  search: string;
  course: string;
  age: string;
  country: string;
  status: ParticipantStatus | "all";
  enrolled: EnrolledPreset;
  dateFrom: string;
  dateTo: string;
}

export const DEFAULT_PARTICIPANT_FILTERS: ParticipantFilters = {
  search: "",
  course: "all",
  age: "all",
  country: "",
  status: "all",
  enrolled: "any",
  dateFrom: "",
  dateTo: "",
};

export interface FilterOption {
  value: string;
  label: string;
}
