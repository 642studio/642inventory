import { useState } from "react";
import { MovementsTable, Movement } from "@/components/MovementsTable";
import { SearchBar } from "@/components/SearchBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// todo: remove mock functionality - replace with API calls
const mockMovements: Movement[] = [
  { movement_id: 1, item_id: "ITEM-0002", item_name: "HDMI Cable 5m", type: "checkout", user: "Alex", project: "Client Shoot", date: "2024-12-03T14:30:00", notes: "Needed for on-location work" },
  { movement_id: 2, item_id: "ITEM-0006", item_name: "Precision Screwdriver Set", type: "checkout", user: "Sam", project: "PC Build", date: "2024-12-02T10:00:00", notes: "" },
  { movement_id: 3, item_id: "ITEM-0003", item_name: "USB-C Cable 1m", type: "checkin", user: "Jordan", project: "", date: "2024-12-01T16:45:00", notes: "Returned from editing station" },
  { movement_id: 4, item_id: "ITEM-0007", item_name: "Thunderbolt 4 Cable", type: "checkout", user: "Taylor", project: "Video Edit", date: "2024-11-30T09:15:00", notes: "" },
  { movement_id: 5, item_id: "ITEM-0007", item_name: "Thunderbolt 4 Cable", type: "checkin", user: "Taylor", project: "", date: "2024-11-29T18:00:00", notes: "Working great" },
  { movement_id: 6, item_id: "ITEM-0001", item_name: "HDMI Cable 2m", type: "checkout", user: "Morgan", project: "Conference Room", date: "2024-11-28T11:30:00", notes: "" },
  { movement_id: 7, item_id: "ITEM-0001", item_name: "HDMI Cable 2m", type: "checkin", user: "Morgan", project: "", date: "2024-11-27T17:00:00", notes: "" },
];

const types = [
  { value: "all", label: "All Types" },
  { value: "checkin", label: "Check In" },
  { value: "checkout", label: "Check Out" },
];

export default function MovementsPage() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");

  const filteredMovements = mockMovements.filter((movement) => {
    const matchesSearch =
      movement.item_name.toLowerCase().includes(search.toLowerCase()) ||
      movement.item_id.toLowerCase().includes(search.toLowerCase()) ||
      movement.user.toLowerCase().includes(search.toLowerCase()) ||
      (movement.project?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchesType = type === "all" || movement.type === type;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Movement History</h1>
        <p className="text-muted-foreground">Track check-ins and check-outs</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Movements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by item, user, or project..."
            />
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="w-full sm:w-[150px]" data-testid="select-filter-type">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                {types.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <MovementsTable movements={filteredMovements} />
        </CardContent>
      </Card>
    </div>
  );
}
