import { useState } from "react";
import { Link } from "wouter";
import { BoxTable, Box } from "@/components/BoxTable";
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

// todo: remove mock functionality - replace with API calls
const mockBoxes: Box[] = [
  { box_id: "C-CBL-01", name: "HDMI Cables", category: "cables/video", level: "A1", description: "All HDMI cables", item_count: 12, created_at: "2024-01-15" },
  { box_id: "C-CBL-02", name: "USB Cables", category: "cables", level: "A2", description: "USB-A, USB-C, Lightning", item_count: 24, created_at: "2024-01-15" },
  { box_id: "C-AUD-01", name: "XLR Cables", category: "cables/audio", level: "B1", description: "Professional audio cables", item_count: 8, created_at: "2024-01-16" },
  { box_id: "C-PC-01", name: "PC Components", category: "pc", level: "C1", description: "RAM, SSD, GPU parts", item_count: 15, created_at: "2024-01-17" },
  { box_id: "C-TLS-01", name: "Hand Tools", category: "tools", level: "C2", description: "Screwdrivers, allen keys", item_count: 20, created_at: "2024-01-18" },
  { box_id: "C-AUD-02", name: "Microphones", category: "audio", level: "B2", description: "Studio microphones", item_count: 6, created_at: "2024-01-19" },
  { box_id: "C-CBL-03", name: "DisplayPort Cables", category: "cables/video", level: "A3", description: "DP 1.4 cables", item_count: 5, created_at: "2024-01-20" },
];

const categories = [
  { value: "all", label: "All Categories" },
  { value: "cables/video", label: "Cables - Video" },
  { value: "cables/audio", label: "Cables - Audio" },
  { value: "cables", label: "Cables - General" },
  { value: "pc", label: "PC Parts" },
  { value: "tools", label: "Tools" },
  { value: "audio", label: "Audio Equipment" },
];

export default function BoxesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filteredBoxes = mockBoxes.filter((box) => {
    const matchesSearch =
      box.name.toLowerCase().includes(search.toLowerCase()) ||
      box.box_id.toLowerCase().includes(search.toLowerCase()) ||
      box.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || box.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Boxes</h1>
          <p className="text-muted-foreground">Manage your storage containers</p>
        </div>
        <Button asChild data-testid="button-add-box">
          <Link href="/add-box">
            <Plus className="mr-2 h-4 w-4" />
            Add Box
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Boxes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search boxes..."
            />
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-filter-category">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <BoxTable
            boxes={filteredBoxes}
            onView={(box) => console.log("View box", box)}
            onEdit={(box) => console.log("Edit box", box)}
          />
        </CardContent>
      </Card>
    </div>
  );
}
