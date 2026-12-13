export interface LeadPayload {
  source:
    | "book-demo"
    | "counselling"
    | "syllabus-plan"
    | "course-enquiry"
    | "contact"
    | "refer"
    | "newsletter";
  name?: string;
  phone?: string;
  email?: string;
  program?: string;
  qualification?: string;
  city?: string;
  startTiming?: string;
  demoDay?: string;
  demoSlot?: string;
  message?: string;
}

export interface LeadSubmissionResult {
  whatsappUrl: string;
  mailtoUrl: string;
  summaryText: string;
}

const WHATSAPP_NUMBER = "919646362327";
const SUPPORT_EMAIL = "support@learnerstrack.com";

export function buildLeadSummary(payload: LeadPayload): string {
  const lines: string[] = [`Learners Track inquiry (${payload.source}):`];
  if (payload.name) lines.push(`Name: ${payload.name.trim()}`);
  if (payload.phone) lines.push(`Phone: ${payload.phone.trim()}`);
  if (payload.email) lines.push(`Email: ${payload.email.trim()}`);
  if (payload.program) lines.push(`Program: ${payload.program.trim()}`);
  if (payload.qualification) lines.push(`Qualification: ${payload.qualification.trim()}`);
  if (payload.city) lines.push(`City: ${payload.city.trim()}`);
  if (payload.startTiming) lines.push(`Start timing: ${payload.startTiming.trim()}`);
  if (payload.demoDay || payload.demoSlot) {
    lines.push(
      `Preferred demo slot: ${[payload.demoDay, payload.demoSlot].filter(Boolean).join(" at ")}`
    );
  }
  if (payload.message) lines.push(`Message: ${payload.message.trim()}`);
  return lines.join("\n");
}

export function getLeadLinks(payload: LeadPayload): LeadSubmissionResult {
  const summaryText = buildLeadSummary(payload);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;
  const mailtoSubject = `Learners Track ${payload.source} inquiry${payload.name ? ` - ${payload.name.trim()}` : ""}`;
  const mailtoUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(summaryText)}`;
  return { whatsappUrl, mailtoUrl, summaryText };
}

/**
 * Phase 1 interim submission handler: builds a prefilled WhatsApp message
 * and mailto fallback without inventing a fake backend success response.
 * Phase 2 replaces this single helper with a verified server API route.
 */
export async function submitLead(payload: LeadPayload): Promise<LeadSubmissionResult> {
  const links = getLeadLinks(payload);
  if (typeof window !== "undefined") {
    window.open(links.whatsappUrl, "_blank", "noopener,noreferrer");
  }
  return links;
}
