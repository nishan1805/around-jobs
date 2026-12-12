import { Badge } from "@/components/ui/badge";
import { Banner } from "@/components/ui/banner";
import { LISTING_STATUS_LABEL, unavailableMessage, type JobStatus } from "@/lib/jobs";
import { cn } from "@/lib/utils";

const badgeType = {
  paused: "paused",
  closed: "closed",
  expired: "expired",
} as const;

/** Explains why a paused, closed, or expired listing cannot be applied to. */
export function ListingNotice({ status, className }: { status: JobStatus; className?: string }) {
  const message = unavailableMessage(status);
  if (!message || status === "live") return null;
  return (
    <div className={cn("flex flex-col gap-3 rounded-lg border border-grey-200 bg-grey-50 p-4", className)}>
      <Badge type={badgeType[status]}>{LISTING_STATUS_LABEL[status]}</Badge>
      <Banner tone={status === "paused" ? "warning" : "error"}>{message}</Banner>
    </div>
  );
}
