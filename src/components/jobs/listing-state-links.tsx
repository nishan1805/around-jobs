import Link from "next/link";

import { jobPath, jobTitleWithCode, LISTING_STATUS_LABEL, sharedDemoJob, unavailableSamples, type ListingSample } from "@/lib/jobs";
import { cn } from "@/lib/utils";

const samples: ListingSample[] = ["paused", "closed", "expired"];

/** Quiet links to the shared demo job and the listings that stay out of live search. */
export function ListingStateLinks({ className }: { className?: string }) {
  return (
    <p className={cn("text-label-medium text-text-tertiary", className)}>
      <Link href={jobPath(sharedDemoJob)} className="text-brand-primary hover:underline">
        {jobTitleWithCode(sharedDemoJob)}
      </Link>
      <span> at {sharedDemoJob.company.name}</span>
      <span> · Unavailable samples: </span>
      {samples.map((status, index) => {
        const job = unavailableSamples[status];
        return (
          <span key={status}>
            {index > 0 && <span> · </span>}
            <Link href={jobPath(job)} className="text-brand-primary hover:underline">
              {LISTING_STATUS_LABEL[status]}
            </Link>
          </span>
        );
      })}
    </p>
  );
}
