import { useState } from "react";
import { Link } from "wouter";
import { ItemTable, Item } from "@/components/ItemTable";
import { CheckInOutModal } from "@/components/CheckInOutModal";
import { SearchBar } from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality - replace with API calls
const mockItems: Item[] = [
  { item_id: "ITEM-0001", name: "HDMI Cable 2m", category: "cables/video", box_id: "C-CBL-01", condition: "good", status: "available", notes: "", created_at: "2024-01-15" },
  { item_id: "ITEM-0002", name: "HDMI Cable 5m", category: "cables/video", box_id: "C-CBL-01", condition: "good", status: "checked-out", notes: "Long cable for studio", created_at: "2024-01-15" },
  { item_id: "ITEM-0003", name: "USB-C Cable 1m", category: "cables", box_id: "C-CBL-02", condition: "good", status: "available", notes: "", created_at: "2024-01-15" },
  { item_id: "ITEM-0004", name: "XLR Cable 10m", category: "cables/audio", box_id: "C-AUD-01", condition: "fair", status: "available", notes: "Slight wear on connector", created_at: "2024-01-16" },
  { item_id: "ITEM-0005", name: "NVMe SSD 1TB", category: "pc", box_id: "C-PC-01", condition: "good", status: "available", notes: "Samsung 980 Pro", created_at: "2024-01-17" },
  { item_id: "ITEM-0006", name: "Precision Screwdriver Set", category: "tools", box_id: "C-TLS-01", condition: "good", status: "checked-out", notes: "", created_at: "2024-01-18" },
  { item_id: "ITEM-0007", name: "Thunderbolt 4 Cable", category: "cables", box_id: "C-CBL-02", condition: "good", status: "available", notes: "40Gbps capable", created_at: "2024-01-19" },
  { item_id: "ITEM-0008", name: "DDR5 RAM 32GB", category: "pc", box_id: "C-PC-01", condition: "good", status: "available", notes: "5600MHz kit", created_at: "2024-01-20" },
];

const categories = [
  { value: "all", label: "All Categories" },
  { value: "cables/video", label: "Cables - Video" },
  { value: "cables/audio", label: "Cables - Audio" },
  { value: "cables", label: "Cables - General" },
  { value: "pc", label: "PC Parts" },
  { value: "tools", label: "Tools" },
];

const statuses = [
  { value: "all", label: "All Status" },
  { value: "available", label: "Available" },
  { value: "checked-out", label: "Checked Out" },
];

export default function ItemsPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [items, setItems] = useState<Item[]>(mockItems);
  const [checkModal, setCheckModal] = useState<{
    open: boolean;
    item: Item | null;
    type: "checkin" | "checkout";
  }>({ open: false, item: null, type: "checkout" });

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.item_id.toLowerCase().includes(search.toLowerCase()) ||
      item.box_id.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || item.category === category;
    const matchesStatus = status === "all" || item.status === status;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleCheckOut = (item: Item) => {
    setCheckModal({ open: true, item, type: "checkout" });
  };

  const handleCheckIn = (item: Item) => {
    setCheckModal({ open: true, item, type: "checkin" });
  };

  const handleMovementSubmit = (data: { user: string; project?: string; notes?: string }) => {
    if (!checkModal.item) return;

    const newStatus = checkModal.type === "checkout" ? "checked-out" : "available";
    
    // todo: remove mock functionality - update via API
    setItems((prev) =>
      prev.map((item) =>
        item.item_id === checkModal.item!.item_id
          ? { ...item, status: newStatus as "available" | "checked-out" }
          : item
      )
    );

    toast({
      title: checkModal.type === "checkout" ? "Item Checked Out" : "Item Checked In",
      description: `${checkModal.item.name} has been ${checkModal.type === "checkout" ? "checked out" : "returned"}.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Items</h1>
          <p className="text-muted-foreground">Manage your equipment inventory</p>
        </div>
        <Button asChild data-testid="button-add-item">
          <Link href="/add-item">
            <Plus className="mr-2 h-4 w-4" />
            Add Item
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Items</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search items..."
            />
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full sm:w-[180px]" data-testid="select-filter-category">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-full sm:w-[150px]" data-testid="select-filter-status">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <ItemTable
            items={filteredItems}
            onCheckIn={handleCheckIn}
            onCheckOut={handleCheckOut}
            onView={(item) => console.log("View item", item)}
            onEdit={(item) => console.log("Edit item", item)}
          />
        </CardContent>
      </Card>

      <CheckInOutModal
        open={checkModal.open}
        onOpenChange={(open) => setCheckModal({ ...checkModal, open })}
        item={checkModal.item}
        type={checkModal.type}
        onSubmit={handleMovementSubmit}
      />
    </div>
  );
}
