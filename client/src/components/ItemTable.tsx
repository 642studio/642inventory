import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { QrCode, Eye, Edit, LogIn, LogOut } from "lucide-react";
import { CategoryBadge } from "./CategoryBadge";
import { StatusBadge } from "./StatusBadge";
import { QRModal } from "./QRModal";

export interface Item {
  item_id: string;
  name: string;
  category: string;
  box_id: string;
  condition: "good" | "fair" | "poor";
  status: "available" | "checked-out";
  notes: string;
  created_at: string;
}

interface ItemTableProps {
  items: Item[];
  onView?: (item: Item) => void;
  onEdit?: (item: Item) => void;
  onCheckIn?: (item: Item) => void;
  onCheckOut?: (item: Item) => void;
}

export function ItemTable({ items, onView, onEdit, onCheckIn, onCheckOut }: ItemTableProps) {
  const [qrModal, setQrModal] = useState<{ open: boolean; item: Item | null }>({
    open: false,
    item: null,
  });

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-medium">Item ID</TableHead>
              <TableHead className="font-medium">Name</TableHead>
              <TableHead className="font-medium">Category</TableHead>
              <TableHead className="font-medium">Box</TableHead>
              <TableHead className="font-medium">Condition</TableHead>
              <TableHead className="font-medium">Status</TableHead>
              <TableHead className="font-medium text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                  No items found. Add your first item to get started.
                </TableCell>
              </TableRow>
            ) : (
              items.map((item) => (
                <TableRow key={item.item_id} className="hover-elevate" data-testid={`row-item-${item.item_id}`}>
                  <TableCell className="font-mono text-sm">{item.item_id}</TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>
                    <CategoryBadge category={item.category} />
                  </TableCell>
                  <TableCell className="font-mono text-sm">{item.box_id}</TableCell>
                  <TableCell>
                    <StatusBadge status={item.condition} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setQrModal({ open: true, item })}
                        data-testid={`button-qr-${item.item_id}`}
                      >
                        <QrCode className="h-4 w-4" />
                      </Button>
                      {item.status === "available" ? (
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => onCheckOut?.(item)}
                          data-testid={`button-checkout-${item.item_id}`}
                        >
                          <LogOut className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => onCheckIn?.(item)}
                          data-testid={`button-checkin-${item.item_id}`}
                        >
                          <LogIn className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onView?.(item)}
                        data-testid={`button-view-${item.item_id}`}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onEdit?.(item)}
                        data-testid={`button-edit-${item.item_id}`}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {qrModal.item && (
        <QRModal
          open={qrModal.open}
          onOpenChange={(open) => setQrModal({ ...qrModal, open })}
          id={qrModal.item.item_id}
          name={qrModal.item.name}
          type="item"
        />
      )}
    </>
  );
}
