import { BoxTable, Box } from "../BoxTable";

const mockBoxes: Box[] = [
  { box_id: "C-CBL-01", name: "HDMI Cables", category: "cables/video", level: "A1", description: "All HDMI cables", item_count: 12, created_at: "2024-01-15" },
  { box_id: "C-CBL-02", name: "USB Cables", category: "cables", level: "A2", description: "USB-A, USB-C, Lightning", item_count: 24, created_at: "2024-01-15" },
  { box_id: "C-PC-01", name: "PC Components", category: "pc", level: "C1", description: "RAM, SSD, GPU parts", item_count: 15, created_at: "2024-01-17" },
];

export default function BoxTableExample() {
  return (
    <BoxTable
      boxes={mockBoxes}
      onView={(box) => console.log("View box", box)}
      onEdit={(box) => console.log("Edit box", box)}
    />
  );
}
