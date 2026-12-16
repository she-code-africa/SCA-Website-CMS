import { Badge } from "@/components/ui/badge";
import type { AccountStatus, ConsentStatus } from "../report-types";

export function ConsentStateBadge({ state }: { state: ConsentStatus | null }) {
  switch (state) {
    case "APPROVED":
      return <Badge className="bg-green-600 text-white">Approved</Badge>;
    case "PENDING":
      return <Badge className="bg-amber-500 text-white">Pending</Badge>;
    case "DECLINED":
      return <Badge variant="destructive">Declined</Badge>;
    case "EXPIRED":
      return <Badge variant="secondary">Expired</Badge>;
    default:
      return <Badge variant="secondary">Unknown</Badge>;
  }
}

export function AccountStatusBadge({
  status,
}: {
  status: AccountStatus | null;
}) {
  switch (status) {
    case "ACTIVE":
      return (
        <Badge variant="outline" className="border-green-600 text-green-700">
          Active
        </Badge>
      );
    case "PENDING_CONSENT":
      return (
        <Badge className="bg-amber-100 text-amber-700">Pending Consent</Badge>
      );
    case "INACTIVE":
      return <Badge variant="secondary">Inactive</Badge>;
    default:
      return <Badge variant="secondary">Unknown</Badge>;
  }
}
