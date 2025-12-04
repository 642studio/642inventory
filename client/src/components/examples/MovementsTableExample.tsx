import { MovementsTable, Movement } from "../MovementsTable";

const mockMovements: Movement[] = [
  { movement_id: 1, item_id: "ITEM-0002", item_name: "HDMI Cable 5m", type: "checkout", user: "Alex", project: "Client Shoot", date: "2024-12-03T14:30:00", notes: "Needed for on-location work" },
  { movement_id: 2, item_id: "ITEM-0006", item_name: "Precision Screwdriver Set", type: "checkout", user: "Sam", project: "PC Build", date: "2024-12-02T10:00:00", notes: "" },
  { movement_id: 3, item_id: "ITEM-0003", item_name: "USB-C Cable 1m", type: "checkin", user: "Jordan", project: "", date: "2024-12-01T16:45:00", notes: "Returned from editing station" },
];

export default function MovementsTableExample() {
  return <MovementsTable movements={mockMovements} />;
}
