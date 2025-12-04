import { Badge } from "@/components/ui/badge";

type Status = "available" | "checked-out" | "good" | "fair" | "poor";

const statusConfig: Record<Status, { label: string; className: string }> = {
  available: {
    label: "Available",
    className: "bg-green-500/20 text-green-400 border-green-500/30",
  },
  "checked-out": {
    label: "Checked Out",
    className: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  },
  good: {
    label: "Good",
    className: "bg-green-500/20 text-green-400 border-green-500/30",
  },
  fair: {
    label: "Fair",
    className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  },
  poor: {
    label: "Poor",
    className: "bg-red-500/20 text-red-400 border-red-500/30",
  },
};

interface StatusBadgeProps {
  status: Status;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.available;

  return (
    <Badge
      variant="outline"
      className={`font-medium ${config.className}`}
      data-testid={`badge-status-${status}`}
    >
      {config.label}
    </Badge>
  );
}
