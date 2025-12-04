import { useState } from "react";
import { useLocation } from "wouter";
import { AddItemForm } from "@/components/AddItemForm";
import { Box } from "@/components/BoxTable";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality - replace with API calls
const mockBoxes: Box[] = [
  { box_id: "C-CBL-01", name: "HDMI Cables", category: "cables/video", level: "A1", description: "All HDMI cables", item_count: 12, created_at: "2024-01-15" },
  { box_id: "C-CBL-02", name: "USB Cables", category: "cables", level: "A2", description: "USB-A, USB-C, Lightning", item_count: 24, created_at: "2024-01-15" },
  { box_id: "C-AUD-01", name: "XLR Cables", category: "cables/audio", level: "B1", description: "Professional audio cables", item_count: 8, created_at: "2024-01-16" },
  { box_id: "C-PC-01", name: "PC Components", category: "pc", level: "C1", description: "RAM, SSD, GPU parts", item_count: 15, created_at: "2024-01-17" },
  { box_id: "C-TLS-01", name: "Hand Tools", category: "tools", level: "C2", description: "Screwdrivers, allen keys", item_count: 20, created_at: "2024-01-18" },
];

export default function AddItemPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: {
    name: string;
    box_id: string;
    condition: "good" | "fair" | "poor";
    notes?: string;
    category: string;
  }) => {
    setIsLoading(true);
    
    // todo: remove mock functionality - replace with API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const itemId = `ITEM-${String(Math.floor(Math.random() * 9999) + 1).padStart(4, "0")}`;
    
    toast({
      title: "Item Created",
      description: `${data.name} (${itemId}) has been added to ${data.box_id}.`,
    });
    
    setIsLoading(false);
    setLocation("/items");
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Add New Item</h1>
        <p className="text-muted-foreground">Add equipment to your inventory with automatic classification</p>
      </div>
      
      <AddItemForm boxes={mockBoxes} onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}
