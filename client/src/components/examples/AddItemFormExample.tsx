import { AddItemForm } from "../AddItemForm";
import { Box } from "../BoxTable";

const mockBoxes: Box[] = [
  { box_id: "C-CBL-01", name: "HDMI Cables", category: "cables/video", level: "A1", description: "", item_count: 12, created_at: "2024-01-15" },
  { box_id: "C-CBL-02", name: "USB Cables", category: "cables", level: "A2", description: "", item_count: 24, created_at: "2024-01-15" },
  { box_id: "C-PC-01", name: "PC Components", category: "pc", level: "C1", description: "", item_count: 15, created_at: "2024-01-17" },
];

export default function AddItemFormExample() {
  return (
    <AddItemForm
      boxes={mockBoxes}
      onSubmit={(data) => console.log("Add item:", data)}
      isLoading={false}
    />
  );
}
