import { StatusBadge } from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="available" />
      <StatusBadge status="checked-out" />
      <StatusBadge status="good" />
      <StatusBadge status="fair" />
      <StatusBadge status="poor" />
    </div>
  );
}
