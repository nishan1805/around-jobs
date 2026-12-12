import { Icon, type IconName } from "@/components/icon";
import type { ApplicationBadgeTone } from "@/lib/applications";
import { cn } from "@/lib/utils";

const styles: Record<ApplicationBadgeTone, { color: string; icon: IconName }> = {
  applied: { color: "bg-grey-100 text-grey-700", icon: "file" },
  viewed: { color: "bg-info-50 text-info-700", icon: "file" },
  shortlisted: { color: "bg-primary-50 text-primary-700", icon: "bookmark" },
  interviewing: { color: "bg-features-50 text-features-700", icon: "calendar" },
  hired: { color: "bg-success-50 text-success-700", icon: "checkCircle" },
  rejected: { color: "bg-error-50 text-error-700", icon: "close" },
  withdrawn: { color: "bg-grey-100 text-text-tertiary", icon: "logout" },
};

export function ApplicationStatusBadge({ tone, label, className }: {
  tone: ApplicationBadgeTone;
  label: string;
  className?: string;
}) {
  const { color, icon } = styles[tone];
  return (
    <span className={cn("inline-flex h-6 w-fit shrink-0 items-center gap-1 rounded-4xl px-3 text-label-medium whitespace-nowrap", color, className)}>
      <Icon name={icon} className="size-4" />
      {label}
    </span>
  );
}
