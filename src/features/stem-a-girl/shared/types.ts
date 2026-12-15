// src/features/stem-a-girl/shared/types.ts

export type LearnerStatus = "Active" | "Completed" | "Inactive";
export type AgeRange = "10-13" | "14-17" | "18-21";

// One learner. The Participants page shows all of them,
// the Consent page only uses the ones under 18.
export type Learner = {
  _id: string;
  name: string;
  username: string;
  email: string;
  course: string;
  completedCourse: string | null;
  completedCourseDate: string | null;
  ageRange: AgeRange;
  age: number;
  country: string;
  status: LearnerStatus;
  enrolledDate: string; // YYYY-MM-DD
  completionDate: string | null; // YYYY-MM-DD
  completion: number; // 0 - 100


  guardianEmail: "user@example.com";
  avatar: "string";
  account_status: "PENDING_CONSENT";
  role: "LEARNER";
  grade: "elementary";
  birthMonth: 12;
  birthYear: 2012;
  isMinor: true;
 
  consentExpiresAt: "2026-12-14T13:00:24.590Z";
  activatedAt: "2026-12-14T13:00:24.590Z";
  deactivatedAt: "2026-12-14T13:00:24.590Z";
  createdAt: "2026-03-13T10:00:00.000Z";
  updatedAt: "2026-03-13T10:00:00.000Z";
};
