import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { LogIn, LogOut } from "lucide-react";
import { format } from "date-fns";

export interface Movement {
  movement_id: number;
  item_id: string;
  item_name: string;
  type: "checkin" | "checkout";
  user: string;
  project?: string;
  date: string;
  notes?: string;
}

interface MovementsTableProps {
  movements: Movement[];
}

export function MovementsTable({ movements }: MovementsTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="font-medium">Type</TableHead>
            <TableHead className="font-medium">Item</TableHead>
            <TableHead className="font-medium">User</TableHead>
            <TableHead className="font-medium">Project</TableHead>
            <TableHead className="font-medium">Date</TableHead>
            <TableHead className="font-medium">Notes</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {movements.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                No movement history yet.
              </TableCell>
            </TableRow>
          ) : (
            movements.map((movement) => (
              <TableRow key={movement.movement_id} data-testid={`row-movement-${movement.movement_id}`}>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      movement.type === "checkout"
                        ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                        : "bg-green-500/20 text-green-400 border-green-500/30"
                    }
                  >
                    {movement.type === "checkout" ? (
                      <LogOut className="mr-1 h-3 w-3" />
                    ) : (
                      <LogIn className="mr-1 h-3 w-3" />
                    )}
                    {movement.type === "checkout" ? "Out" : "In"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{movement.item_name}</p>
                    <p className="font-mono text-xs text-muted-foreground">{movement.item_id}</p>
                  </div>
                </TableCell>
                <TableCell>{movement.user}</TableCell>
                <TableCell className="text-muted-foreground">
                  {movement.project || "-"}
                </TableCell>
                <TableCell className="text-sm">
                  {format(new Date(movement.date), "MMM d, yyyy h:mm a")}
                </TableCell>
                <TableCell className="max-w-[200px] truncate text-muted-foreground">
                  {movement.notes || "-"}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
