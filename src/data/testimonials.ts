export interface TestimonialItem {
  id: string;
  quote: string;
  studentName: string;
  programName: string;
  cohortType?: "Short Program" | "Advanced Diploma" | "B.Voc Degree";
  photoSrc?: string;
}

/**
 * Intentionally empty in Phase 1B.
 * Do not add placeholder or invented quotes.
 * Populate only with real, consented learner quotes (see TESTIMONIALS_NEEDED.md).
 */
export const realTestimonials: TestimonialItem[] = [];
