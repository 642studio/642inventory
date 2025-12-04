import { StatsCard } from "../StatsCard";
import { Package, Tag, LogOut, Clock } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Total Boxes"
        value={5}
        icon={Package}
        description="Storage containers"
      />
      <StatsCard
        title="Total Items"
        value={42}
        icon={Tag}
        description="Equipment tracked"
      />
      <StatsCard
        title="Checked Out"
        value={3}
        icon={LogOut}
        description="Items in use"
      />
      <StatsCard
        title="Recent Activity"
        value={7}
        icon={Clock}
        description="Movements this week"
      />
    </div>
  );
}
