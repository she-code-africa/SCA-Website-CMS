// /* eslint-disable @typescript-eslint/no-explicit-any */
// export type CourseState = "draft" | "published" | "archived";

// // export interface Lesson {
// //   _id?: string;
// //   title: string;
// //   description: string;
// //   videoUrl?: string;
// //   thumbnail?: string;
// //   durationMinutes?: number;
// //   order: number;
// //   practiceTask?: string;
// //   resources?: Array<{ title: string; url: string }>;
// //   createdAt?: string;
// //   updatedAt?: string;
// // }

// export interface Module {
//   _id?: string;
//   title: string;
//   description: string;
//   weekLabel?: string;
//   order: number;
//   estimatedMinutes?: number;
//   lessons?: Lesson[];
//   createdAt?: string;
//   updatedAt?: string;
// }

// export interface Course {
//   _id: string;
//   title: string;
//   slug: string;
//   description: string;
//   image?: string;
//   icon?: string;
//   difficulty?: string;
//   estimatedHours?: string;
//   link?: string;
//   featured?: boolean;
//   state?: CourseState;
//   // activity?: string; // Activity ID (if linked)
//   activity?: string | { _id: string; name: string; [key: string]: any };
//   totalWeeks?: number;
//   totalLessons?: number;
//   totalDurationMinutes?: number;
//   modules?: Module[];
//   createdAt?: string;
//   updatedAt?: string;
// }

// export type CourseUpsertInput = {
//   title: string;
//   slug?: string;
//   description: string;
//   image?: string;
//   icon?: string;
//   difficulty?: string;
//   estimatedHours?: string;
//   link: string;
//   featured?: boolean;
//   state?: CourseState;
//   activity: string;
//   modules?: Module[];
// };

// export interface CourseFilters {
//   search?: string;
//   state?: string;
//   sortBy?: string;
//   activity?: string;
// }

// // Add a course
// export type Resource = {
//   _id?: string;
//   __v?: number;
//   title: string;
//   url: string;
// };

// export type Lesson = {
//   title: string;
//   description: string;
//   videoUrl: string;
//   thumbnail?: string;
//   durationMinutes: string;
//   order: string;
//   practiceTask: string;
//   resources: Resource[];
//   _id?: string;
//   __v?: number;
//   createdAt?: string;
//   updatedAt?: string;
//   isPreview?: boolean;
// };

// export type CourseModule = {
//   title: string;
//   description: string;
//   weekLabel?: string;
//   order: string;
//   estimatedMinutes: string;
//   lessons: Lesson[];
//   _id?: string;
//   __v?: number;
//   createdAt?: string;
//   updatedAt?: string;
// };

// src/features/stem-a-girl/courses/types.ts

export type CourseState = "draft" | "published" | "archived";

// ─── Shared types ───────────────────────────────────

export type Resource = {
  _id?: string;
  __v?: number;
  title: string;
  url: string;
};

export interface CourseActivity {
  _id: string;
  title?: string;
  name?: string;
}

// ─── Backend response types ─────────────────────────

export interface CourseLesson {
  _id: string;
  title: string;
  description?: string;
  image?: string;
  videoUrl?: string;
  thumbnail?: string;
  durationMinutes?: number;
  durationSeconds?: number;
  order: number;
  practiceTask?: string;
  resources?: Resource[];
  isPreview?: boolean;
  locked?: boolean;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

export interface Module {
  _id: string;
  title: string;
  description?: string;
  image?: string;
  weekLabel?: string;
  order: number;
  estimatedMinutes?: number;
  lessons?: CourseLesson[];
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

// ─── Course response ────────────────────────────────

export interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  image?: string;
  icon?: string;
  difficulty?: string;
  estimatedHours?: string;
  link?: string;
  featured?: boolean;
  state?: CourseState;
  activity?: string | CourseActivity | null;
  totalWeeks?: number;
  totalLessons?: number;
  totalDurationMinutes?: number;
  modules?: Module[];
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

// ─── Catalog response ───────────────────────────────

export interface CourseCatalogItem {
  _id: string;
  title: string;
  slug: string;
  description: string;
  image?: string;
  icon?: string;
  difficulty?: string;
  estimatedHours?: string;
  featured?: boolean;
  totalWeeks?: number;
  totalLessons?: number;
}

// ─── Roadmap response ───────────────────────────────

export interface CourseRoadmap {
  _id: string;
  slug: string;
  title: string;
  description?: string;
  estimatedHours?: string;
  totalWeeks?: number;
  totalLessons?: number;
  totalDurationMinutes?: number;
  modules: Module[];
}

// ─── Combined catalog and roadmap response ──────────

export interface CourseWithRoadmap extends CourseCatalogItem {
  modules: Module[];
  totalDurationMinutes?: number;
}

// ─── Lesson form type ───────────────────────────────

export type Lesson = {
  _id?: string;
  __v?: number;
  title: string;
  description: string;
  image?: string;
  videoUrl: string;
  thumbnail?: string;
  durationMinutes: string;
  order: string;
  practiceTask: string;
  resources: Resource[];
  isPreview?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

// ─── Module form type ───────────────────────────────

export type CourseModule = {
  _id?: string;
  __v?: number;
  title: string;
  description: string;
  image?: string;
  weekLabel: string;
  order: string;
  estimatedMinutes: string;
  lessons: Lesson[];
  createdAt?: string;
  updatedAt?: string;
};

// ─── Lesson request payload ─────────────────────────

export interface CourseLessonInput {
  _id?: string;
  title: string;
  description?: string;
  image?: string;
  videoUrl?: string;
  thumbnail?: string;
  durationMinutes?: number;
  order?: number;
  practiceTask?: string;
  resources?: Resource[];
  isPreview?: boolean;
}

// ─── Module request payload ─────────────────────────

export interface CourseModuleInput {
  _id?: string;
  title: string;
  description?: string;
  image?: string;
  weekLabel?: string;
  order?: number;
  estimatedMinutes?: number;
  lessons?: CourseLessonInput[];
}

// ─── Create course request ──────────────────────────

export type CourseUpsertInput = {
  title: string;
  slug?: string;
  description: string;
  image?: string | File;
  icon?: string;
  difficulty?: string;
  estimatedHours?: string;
  link?: string;
  featured?: boolean;
  state?: CourseState;
  activity?: string;
  modules?: CourseModuleInput[];
};

// ─── Update course request ──────────────────────────

export type CourseUpdateInput = Partial<
  Omit<CourseUpsertInput, "activity">
> & {
  activity?: string | null;
};

// ─── Course filters ─────────────────────────────────

export interface CourseFilters {
  search?: string;
  state?: string;
  sortBy?: string;
  activity?: string;
}