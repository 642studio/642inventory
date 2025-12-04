import { ItemTable, Item } from "../ItemTable";

const mockItems: Item[] = [
  { item_id: "ITEM-0001", name: "HDMI Cable 2m", category: "cables/video", box_id: "C-CBL-01", condition: "good", status: "available", notes: "", created_at: "2024-01-15" },
  { item_id: "ITEM-0002", name: "HDMI Cable 5m", category: "cables/video", box_id: "C-CBL-01", condition: "good", status: "checked-out", notes: "Long cable", created_at: "2024-01-15" },
  { item_id: "ITEM-0005", name: "NVMe SSD 1TB", category: "pc", box_id: "C-PC-01", condition: "good", status: "available", notes: "Samsung 980 Pro", created_at: "2024-01-17" },
];

export default function ItemTableExample() {
  return (
    <ItemTable
      items={mockItems}
      onView={(item) => console.log("View item", item)}
      onEdit={(item) => console.log("Edit item", item)}
      onCheckIn={(item) => console.log("Check in", item)}
      onCheckOut={(item) => console.log("Check out", item)}
    />
  );
}
