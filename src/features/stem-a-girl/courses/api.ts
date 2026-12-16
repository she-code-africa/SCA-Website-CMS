// // src/features/stem-a-girl/courses/api.ts

// import { stemApi as api, api as rbacApi } from "@/lib/api/client";
// import type { Course, CourseUpsertInput } from "./types";

// export type CourseCatalogItem = Pick<
//   Course,
//   | "_id"
//   | "title"
//   | "slug"
//   | "description"
//   | "image"
//   | "difficulty"
//   | "estimatedHours"
//   | "featured"
// >;

// export type CourseRoadmap = {
//   _id: string;
//   slug: string;
//   title: string;
//   description: string;
//   totalWeeks?: number;
//   totalLessons?: number;
//   totalDurationMinutes?: number;
//   modules: NonNullable<Course["modules"]>;
// };

// export type CourseWithRoadmap = CourseCatalogItem & {
//   modules: NonNullable<Course["modules"]>;
//   totalWeeks?: number;
//   totalLessons?: number;
//   totalDurationMinutes?: number;
// };

// // Get all published courses
// export async function getCourses(): Promise<Course[]> {
//   // const res = await api.get<Course[]>("/courses/catalog", {
//   //   skipAuth: true,
//   // });

//   const res = await rbacApi.get<Course[]>("/lms-admin/courses");

//   return Array.isArray(res) ? res : [];
// }

// // Get basic information about a course
// export async function getCourse(id: string): Promise<CourseCatalogItem> {
//   return rbacApi.get<CourseCatalogItem>(
//     `/lms-admin/courses/${encodeURIComponent(id)}`,
//     {
//       skipAuth: true,
//     },
//   );
// }

// // Get modules and lessons
// export async function getCourseRoadmap(slug: string): Promise<CourseRoadmap> {
//   return api.get<CourseRoadmap>(
//     `/courses/${encodeURIComponent(slug)}/roadmap`,
//     {
//       skipAuth: true,
//     },
//   );
// }

// // Combine course information with its modules and lessons
// export async function getCourseWithRoadmap(
//   slug: string,
// ): Promise<CourseWithRoadmap> {
//   const [course, roadmap] = await Promise.all([
//     getCourse(slug),
//     getCourseRoadmap(slug),
//   ]);

//   if (!Array.isArray(roadmap.modules)) {
//     throw new Error("Unable to retrieve course modules.");
//   }

//   return {
//     ...course,
//     modules: roadmap.modules,
//     totalWeeks: roadmap.totalWeeks,
//     totalLessons: roadmap.totalLessons,
//     totalDurationMinutes: roadmap.totalDurationMinutes,
//   };
// }

// export async function createCourse(input: CourseUpsertInput): Promise<Course> {
//   // Send JSON, not FormData
//   return await api.post("/course", input);
// }

// export async function updateCourse(
//   id: string,
//   input: CourseUpsertInput,
// ): Promise<Course> {
//   return await api.put(`/course/${id}`, input);
// }

// export async function deleteCourse(id: string): Promise<void> {
//   await api.delete(`/course/${id}`);
// }

// src/features/stem-a-girl/courses/api.ts

import { api as rbacApi } from "@/lib/api/client";
import type { Course, CourseUpsertInput } from "./types";

// Get all courses
export async function getCourses(): Promise<Course[]> {
  const res = await rbacApi.get<Course[]>("/lms-admin/courses");

  return Array.isArray(res) ? res : [];
}

// Get full course details, including modules and lessons
export async function getCourse(courseId: string): Promise<Course> {
  const course = await rbacApi.get<Course>(`/lms-admin/courses/${courseId}`);

  if (!Array.isArray(course.modules)) {
    throw new Error("Unable to retrieve course modules.");
  }

  return course;
}

// Create course
export async function createCourse(input: CourseUpsertInput): Promise<Course> {
  return rbacApi.post<Course>("/lms-admin/courses", input);
}

// Update course
export async function updateCourse(
  courseId: string,
  input: CourseUpsertInput,
): Promise<Course> {
  return rbacApi.put<Course>(`/lms-admin/courses/${courseId}`, input);
}

// Delete course
export async function deleteCourse(courseId: string): Promise<void> {
  await rbacApi.delete(`/lms-admin/courses/${courseId}`);
}
