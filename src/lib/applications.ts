import { formatDayMonth, isOpen, relativeDay, type Job } from "@/lib/jobs";
import type { Application, ApplicationEvent, ApplicationStage } from "@/lib/seeker-store";

/** The seven statuses shared with the employer and admin prototypes. */
export const applicationStatuses = [
  "applied",
  "viewed",
  "shortlisted",
  "interviewing",
  "hired",
  "rejected",
  "withdrawn",
] as const satisfies readonly ApplicationStage[];

export const stageLabels: Record<ApplicationStage, string> = {
  applied: "Applied",
  viewed: "Viewed",
  shortlisted: "Shortlisted",
  interviewing: "Interviewing",
  hired: "Hired",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};

export type ApplicationListFilter = "all" | ApplicationStage;

export const applicationFilters: { key: ApplicationListFilter; label: string }[] = [
  { key: "all", label: "All" },
  ...applicationStatuses.map((key) => ({ key, label: stageLabels[key] })),
];

export type ApplicationBadgeTone = ApplicationStage;

/** Applied, Viewed, Shortlisted and Interviewing can still be withdrawn. */
export const canWithdraw = (application: Pick<Application, "stage">) =>
  application.stage === "applied" ||
  application.stage === "viewed" ||
  application.stage === "shortlisted" ||
  application.stage === "interviewing";

export const isEnded = (application: Pick<Application, "stage">) =>
  application.stage === "rejected" || application.stage === "withdrawn";

export function applicationBadge(application: Application): { label: string; tone: ApplicationBadgeTone } {
  return { label: stageLabels[application.stage], tone: application.stage };
}

/** Stable display id in the APP-2026-0487 shape. */
export function applicationDisplayId(application: Application) {
  const year = application.appliedOn.slice(0, 4) || "2026";
  let hash = 0;
  for (const char of application.jobSlug) hash = (hash * 33 + char.charCodeAt(0)) % 9000;
  return `APP-${year}-${1000 + hash}`;
}

export function statusLabel(application: Application) {
  return stageLabels[application.stage];
}

const eventCopy: Record<ApplicationStage, string> = {
  applied: "Application submitted",
  viewed: "Employer viewed your profile",
  shortlisted: "You were shortlisted",
  interviewing: "Interview scheduled",
  hired: "The employer hired you",
  rejected: "The employer rejected this application",
  withdrawn: "You withdrew this application",
};

export function eventText(event: ApplicationEvent, application: Application) {
  if (event.stage === "interviewing" && application.interviewOn)
    return `Interview set for ${formatDayMonth(application.interviewOn)}`;
  return eventCopy[event.stage];
}

/** "Today, 10:30 AM (Sample)" */
export function eventWhen(event: ApplicationEvent) {
  const day = relativeDay(event.on);
  return event.time ? `${day}, ${event.time}` : day;
}

/** "Applied 3 days ago" / "Applied today" */
export function appliedWhen(application: Application) {
  const day = relativeDay(application.appliedOn);
  return day === "Today" ? "Applied today" : `Applied ${day.toLowerCase()}`;
}

export function nextStep(application: Application, job: Job) {
  if (application.stage === "withdrawn")
    return isOpen(job) ? "You can apply again while the job is live." : "This job is not accepting applications.";
  if (application.stage === "rejected")
    return "This application was rejected. New jobs near you are added every day, so keep applying.";
  if (application.stage === "hired") return `${job.company.name} hired you for this role.`;
  if (!isOpen(job)) return "This job is not accepting new applications. Your current status is unchanged.";
  switch (application.stage) {
    case "applied":
      return "Employers usually look at new applications within 2–3 days.";
    case "viewed":
      return "If your profile is a match, the employer will shortlist you.";
    case "shortlisted":
      return "The employer may call you to fix an interview time.";
    case "interviewing":
      return application.interviewOn
        ? `Your interview is on ${formatDayMonth(application.interviewOn)}. Carry an ID proof and reach 10 minutes early.`
        : "The employer will share the interview time with you.";
  }
}
