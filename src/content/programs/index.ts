import { CourseDetailContent } from "./types";
import { developmentPrograms } from "./development";
import { dataAndAiPrograms } from "./dataAndAi";
import { engineeringPrograms } from "./engineering";
import { securityBusinessSciencePrograms } from "./securityAndBusinessAndScience";

export * from "./types";

export const allCourseDetails: CourseDetailContent[] = [
  ...developmentPrograms,
  ...dataAndAiPrograms,
  ...engineeringPrograms,
  ...securityBusinessSciencePrograms,
];

export const courseDetailsMap: Record<string, CourseDetailContent> = allCourseDetails.reduce(
  (acc, course) => {
    acc[course.slug] = course;
    return acc;
  },
  {} as Record<string, CourseDetailContent>
);

export function getCourseDetailBySlug(slug: string): CourseDetailContent | undefined {
  return courseDetailsMap[slug];
}
