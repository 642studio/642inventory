import { Badge } from "@/components/ui/badge";
import { Cable, Cpu, Wrench, Mic2, Monitor, HardDrive, Box } from "lucide-react";

const categoryConfig: Record<string, { icon: typeof Cable; className: string }> = {
  "cables/video": { icon: Monitor, className: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  "cables/audio": { icon: Mic2, className: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
  "cables": { icon: Cable, className: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" },
  "pc": { icon: Cpu, className: "bg-green-500/20 text-green-400 border-green-500/30" },
  "tools": { icon: Wrench, className: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
  "audio": { icon: Mic2, className: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
  "storage": { icon: HardDrive, className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
};

interface CategoryBadgeProps {
  category: string;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const config = categoryConfig[category.toLowerCase()] || {
    icon: Box,
    className: "bg-muted text-muted-foreground border-muted",
  };
  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={`gap-1 font-medium ${config.className}`}
      data-testid={`badge-category-${category}`}
    >
      <Icon className="h-3 w-3" />
      {category}
    </Badge>
  );
}
