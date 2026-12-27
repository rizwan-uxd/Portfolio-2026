// Two highlight squares beside a wide metric card (owner, 2026-12-27; three before), each with a line icon (components/WorkIcons.tsx), per project in Selected works, next to the metric square (owner, 2026-11-01).
// Each label is the owner's own bold lead from the case study (lib/case-studies.ts, from the live /work/<slug> pages).
// Bodies are the case study sentence, shortened where it ran long; the owner reviews the wording.
import type { WorkIconName } from "@/components/WorkIcons";

export type Highlight = { icon: WorkIconName; label: string; body: string };

export const workHighlights: Record<string, Highlight[]> = {
  "hajj-operations-platform": [ // two, beside the wide metric card (owner, 2026-12-27, Option A)
    { icon: "git-branch", label: "Corrected workflow", body: "Project managers capture, Mecca validates, the CEO and operations decide." },
    { icon: "layers", label: "Two linked systems", body: "Power BI and data entry share statuses, approvals and language." },
  ],
  "dubainow-mobile-app": [
    { icon: "component", label: "Design System Approach", body: "Reusable components to establish consistency in all services." },
    { icon: "timer", label: "57 services in a year", body: "28 new and 29 enhanced services shipped on the design system within a year, with CSAT at 70%." },
  ],
  "secure-communication-app": [
    { icon: "search", label: "Competitor analysis", body: "Defined primary features to build through secondary research & competitor analysis." },
    { icon: "user-check", label: "Iterative guerrilla testing", body: "Conducted guerrilla testing for validation to identify usability issues and test design assumptions." },
  ],
  "emirates-islamic-digital-ux": [
    { icon: "compass", label: "UX discovery in grooming", body: "Story mapping prioritised every user story against the squad’s objectives, with a user survey when a story needed more evidence." },
    { icon: "users", label: "NPS above 85", body: "Customer advocacy exceeded 85, and complaints fell to fewer than 3 a week by sprint 18." },
  ],
};
