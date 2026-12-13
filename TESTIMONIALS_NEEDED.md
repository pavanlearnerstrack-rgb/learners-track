# Real Student & Alumni Testimonials Needed (`TESTIMONIALS_NEEDED.md`)

Phase 1B enforces zero invented social proof. The quote component on the Home Page (`src/components/home/TestimonialsSection.tsx`) reads from `src/data/testimonials.ts`, which ships intentionally empty (`[]`) so **no placeholder quotes render on the site**.

## Owner Action Requested
Please collect and provide **3 to 6 real, consented learner quotes** containing:
1. **Student Full Name** (or consented display name)
2. **Program Completed** (one of the 47 Learners Track courses, MIU Advanced Diplomas, or B.Voc degrees)
3. **Verifiable Quote** (1 to 3 concise sentences focusing on live mentorship, capstones, or placement prep — free of exaggerated salary guarantees)
4. **Optional Photo** (square headshot under `/public/img/testimonials/` with explicit permission)

Once received, populate `export const realTestimonials: TestimonialItem[] = [...]` inside `src/data/testimonials.ts` and rebuild (`npm run build`). The minimalist editorial testimonial section will appear automatically on the Home Page.
