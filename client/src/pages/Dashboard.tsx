import { useState } from "react";
import { Link } from "wouter";
import { StatsCard } from "@/components/StatsCard";
import { BoxTable, Box } from "@/components/BoxTable";
import { ItemTable, Item } from "@/components/ItemTable";
import { MovementsTable, Movement } from "@/components/MovementsTable";
import { CheckInOutModal } from "@/components/CheckInOutModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Tag, LogOut, Clock, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality - replace with API calls
const mockBoxes: Box[] = [
  { box_id: "C-CBL-01", name: "HDMI Cables", category: "cables/video", level: "A1", description: "All HDMI cables", item_count: 12, created_at: "2024-01-15" },
  { box_id: "C-CBL-02", name: "USB Cables", category: "cables", level: "A2", description: "USB-A, USB-C, Lightning", item_count: 24, created_at: "2024-01-15" },
  { box_id: "C-AUD-01", name: "XLR Cables", category: "cables/audio", level: "B1", description: "Professional audio cables", item_count: 8, created_at: "2024-01-16" },
  { box_id: "C-PC-01", name: "PC Components", category: "pc", level: "C1", description: "RAM, SSD, GPU parts", item_count: 15, created_at: "2024-01-17" },
  { box_id: "C-TLS-01", name: "Hand Tools", category: "tools", level: "C2", description: "Screwdrivers, allen keys", item_count: 20, created_at: "2024-01-18" },
];

const mockItems: Item[] = [
  { item_id: "ITEM-0001", name: "HDMI Cable 2m", category: "cables/video", box_id: "C-CBL-01", condition: "good", status: "available", notes: "", created_at: "2024-01-15" },
  { item_id: "ITEM-0002", name: "HDMI Cable 5m", category: "cables/video", box_id: "C-CBL-01", condition: "good", status: "checked-out", notes: "Long cable for studio", created_at: "2024-01-15" },
  { item_id: "ITEM-0003", name: "USB-C Cable 1m", category: "cables", box_id: "C-CBL-02", condition: "good", status: "available", notes: "", created_at: "2024-01-15" },
  { item_id: "ITEM-0004", name: "XLR Cable 10m", category: "cables/audio", box_id: "C-AUD-01", condition: "fair", status: "available", notes: "Slight wear on connector", created_at: "2024-01-16" },
  { item_id: "ITEM-0005", name: "NVMe SSD 1TB", category: "pc", box_id: "C-PC-01", condition: "good", status: "available", notes: "Samsung 980 Pro", created_at: "2024-01-17" },
  { item_id: "ITEM-0006", name: "Precision Screwdriver Set", category: "tools", box_id: "C-TLS-01", condition: "good", status: "checked-out", notes: "", created_at: "2024-01-18" },
];

const mockMovements: Movement[] = [
  { movement_id: 1, item_id: "ITEM-0002", item_name: "HDMI Cable 5m", type: "checkout", user: "Alex", project: "Client Shoot", date: "2024-12-03T14:30:00", notes: "Needed for on-location work" },
  { movement_id: 2, item_id: "ITEM-0006", item_name: "Precision Screwdriver Set", type: "checkout", user: "Sam", project: "PC Build", date: "2024-12-02T10:00:00", notes: "" },
  { movement_id: 3, item_id: "ITEM-0003", item_name: "USB-C Cable 1m", type: "checkin", user: "Jordan", project: "", date: "2024-12-01T16:45:00", notes: "Returned from editing station" },
];

export default function Dashboard() {
  const { toast } = useToast();
  const [items, setItems] = useState<Item[]>(mockItems);
  const [movements, setMovements] = useState<Movement[]>(mockMovements);
  const [checkModal, setCheckModal] = useState<{
    open: boolean;
    item: Item | null;
    type: "checkin" | "checkout";
  }>({ open: false, item: null, type: "checkout" });

  const stats = {
    totalBoxes: mockBoxes.length,
    totalItems: items.length,
    checkedOut: items.filter((i) => i.status === "checked-out").length,
    recentActivity: movements.length,
  };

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

    const newMovement: Movement = {
      movement_id: movements.length + 1,
      item_id: checkModal.item.item_id,
      item_name: checkModal.item.name,
      type: checkModal.type,
      user: data.user,
      project: data.project,
      date: new Date().toISOString(),
      notes: data.notes,
    };
    setMovements((prev) => [newMovement, ...prev]);

    toast({
      title: checkModal.type === "checkout" ? "Item Checked Out" : "Item Checked In",
      description: `${checkModal.item.name} has been ${checkModal.type === "checkout" ? "checked out" : "returned"}.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your studio inventory</p>
        </div>
        <div className="flex gap-2">
          <Button asChild data-testid="button-add-box">
            <Link href="/add-box">
              <Plus className="mr-2 h-4 w-4" />
              Add Box
            </Link>
          </Button>
          <Button asChild variant="outline" data-testid="button-add-item">
            <Link href="/add-item">
              <Plus className="mr-2 h-4 w-4" />
              Add Item
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Boxes"
          value={stats.totalBoxes}
          icon={Package}
          description="Storage containers"
        />
        <StatsCard
          title="Total Items"
          value={stats.totalItems}
          icon={Tag}
          description="Equipment tracked"
        />
        <StatsCard
          title="Checked Out"
          value={stats.checkedOut}
          icon={LogOut}
          description="Items in use"
        />
        <StatsCard
          title="Recent Activity"
          value={stats.recentActivity}
          icon={Clock}
          description="Movements this week"
        />
      </div>

      <Tabs defaultValue="items" className="space-y-4">
        <TabsList>
          <TabsTrigger value="items" data-testid="tab-items">Recent Items</TabsTrigger>
          <TabsTrigger value="boxes" data-testid="tab-boxes">Boxes</TabsTrigger>
          <TabsTrigger value="activity" data-testid="tab-activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="items">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <CardTitle>Items</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/items">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <ItemTable
                items={items.slice(0, 5)}
                onCheckIn={handleCheckIn}
                onCheckOut={handleCheckOut}
                onView={(item) => console.log("View item", item)}
                onEdit={(item) => console.log("Edit item", item)}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="boxes">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <CardTitle>Boxes</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/boxes">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <BoxTable
                boxes={mockBoxes.slice(0, 5)}
                onView={(box) => console.log("View box", box)}
                onEdit={(box) => console.log("Edit box", box)}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <CardTitle>Recent Activity</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/movements">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <MovementsTable movements={movements.slice(0, 5)} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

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
