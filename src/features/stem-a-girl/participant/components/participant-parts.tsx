// // src/features/stem-a-girl/participants/components/participant-parts.tsx
// // Small pieces used by both the table and the mobile card.

// import { Check } from "lucide-react";
// import { Badge } from "@/components/ui/badge";
// import { cn } from "@/lib/utils/utils";
// import type { LearnerStatus } from "@/features/stem-a-girl/shared/types";

// export function ParticipantStatusBadge({ status }: { status: LearnerStatus }) {
//   if (status === "Active") return <Badge className="bg-green-600">Active</Badge>;
//   if (status === "Completed") {
//     return <Badge className="bg-blue-600">Completed</Badge>;
//   }
//   return <Badge variant="secondary">Inactive</Badge>;
// }

// export function CompletedTag({ title }: { title?: string }) {
//   return (
//     <span
//       title={title}
//       className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-700"
//     >
//       <Check className="h-3 w-3" />
//       Completed
//     </span>
//   );
// }

// export function CompletionBar({ value }: { value: number }) {
//   return (
//     <div className="flex items-center gap-2">
//       <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
//         <div
//           className={cn(
//             "h-full rounded-full",
//             value >= 70 ? "bg-green-600" : "bg-primary",
//           )}
//           style={{ width: `${value}%` }}
//         />
//       </div>
//       <span className="text-xs font-semibold">{value}%</span>
//     </div>
//   );
// }

// src/features/stem-a-girl/participants/components/participant-parts.tsx

import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/utils";

import type { ParticipantStatus } from "../report-types";

const STATUS_CONFIG: Record<
  ParticipantStatus,
  {
    label: string;
    className: string;
  }
> = {
  ACTIVE: {
    label: "Active",
    className: "bg-green-600 text-white",
  },

  COMPLETED: {
    label: "Completed",
    className: "bg-blue-600 text-white",
  },

  INACTIVE: {
    label: "Inactive",
    className: "bg-gray-100 text-gray-700",
  },

  PENDING_CONSENT: {
    label: "Pending Consent",
    className: "bg-amber-100 text-amber-700",
  },

  NOT_ENROLLED: {
    label: "Not Enrolled",
    className: "bg-gray-100 text-gray-700",
  },
};

export function ParticipantStatusBadge({
  status,
}: {
  status: ParticipantStatus;
}) {
  const config = STATUS_CONFIG[status];

  if (!config) {
    return <Badge variant="secondary">Unknown</Badge>;
  }

  return <Badge className={config.className}>{config.label}</Badge>;
}

export function CompletedTag({ title }: { title?: string }) {
  return (
    <span
      title={title}
      className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-700"
    >
      <Check className="h-3 w-3" />
      Completed
    </span>
  );
}

export function CompletionBar({ value }: { value: number }) {
  const progress = Number.isFinite(value)
    ? Math.min(100, Math.max(0, value))
    : 0;

  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            progress >= 70 ? "bg-green-600" : "bg-primary",
          )}
          style={{ width: `${progress}%` }}
        />
      </div>

      <span className="text-xs font-semibold">{progress}%</span>
    </div>
  );
}
