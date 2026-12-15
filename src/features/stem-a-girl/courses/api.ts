// src/features/stem-a-girl/courses/api.ts

import { stemApi as api } from "@/lib/api/client";
import type { Course, CourseUpsertInput } from "./types";

export type CourseCatalogItem = Pick<
  Course,
  | "_id"
  | "title"
  | "slug"
  | "description"
  | "image"
  | "difficulty"
  | "estimatedHours"
  | "featured"
>;

export type CourseRoadmap = {
  _id: string;
  slug: string;
  title: string;
  description: string;
  totalWeeks?: number;
  totalLessons?: number;
  totalDurationMinutes?: number;
  modules: NonNullable<Course["modules"]>;
};

export type CourseWithRoadmap = CourseCatalogItem & {
  modules: NonNullable<Course["modules"]>;
  totalWeeks?: number;
  totalLessons?: number;
  totalDurationMinutes?: number;
};

// Get all published courses
export async function getCourses(): Promise<Course[]> {
  const res = await api.get<Course[]>("/courses/catalog", {
    skipAuth: true,
  });

  return Array.isArray(res) ? res : [];
}

// Get basic information about a course
export async function getCourse(
  slug: string,
): Promise<CourseCatalogItem> {
  return api.get<CourseCatalogItem>(
    `/courses/catalog/${encodeURIComponent(slug)}`,
    {
      skipAuth: true,
    },
  );
}

// Get modules and lessons
export async function getCourseRoadmap(
  slug: string,
): Promise<CourseRoadmap> {
  return api.get<CourseRoadmap>(
    `/courses/${encodeURIComponent(slug)}/roadmap`,
    {
      skipAuth: true,
    },
  );
}

// Combine course information with its modules and lessons
export async function getCourseWithRoadmap(
  slug: string,
): Promise<CourseWithRoadmap> {
  const [course, roadmap] = await Promise.all([
    getCourse(slug),
    getCourseRoadmap(slug),
  ]);

  if (!Array.isArray(roadmap.modules)) {
    throw new Error("Unable to retrieve course modules.");
  }

  return {
    ...course,
    modules: roadmap.modules,
    totalWeeks: roadmap.totalWeeks,
    totalLessons: roadmap.totalLessons,
    totalDurationMinutes: roadmap.totalDurationMinutes,
  };
}

export async function createCourse(input: CourseUpsertInput): Promise<Course> {
  // Send JSON, not FormData
  return await api.post("/course", input);
}

export async function updateCourse(
  id: string,
  input: CourseUpsertInput,
): Promise<Course> {
  return await api.put(`/course/${id}`, input);
}

export async function deleteCourse(id: string): Promise<void> {
  await api.delete(`/course/${id}`);
}
