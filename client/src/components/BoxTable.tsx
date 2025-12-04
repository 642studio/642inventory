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
import { QrCode, Eye, Edit } from "lucide-react";
import { CategoryBadge } from "./CategoryBadge";
import { QRModal } from "./QRModal";

export interface Box {
  box_id: string;
  name: string;
  category: string;
  level: string;
  description: string;
  item_count?: number;
  created_at: string;
}

interface BoxTableProps {
  boxes: Box[];
  onView?: (box: Box) => void;
  onEdit?: (box: Box) => void;
}

export function BoxTable({ boxes, onView, onEdit }: BoxTableProps) {
  const [qrModal, setQrModal] = useState<{ open: boolean; box: Box | null }>({
    open: false,
    box: null,
  });

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-medium">Box ID</TableHead>
              <TableHead className="font-medium">Name</TableHead>
              <TableHead className="font-medium">Category</TableHead>
              <TableHead className="font-medium">Level</TableHead>
              <TableHead className="font-medium text-center">Items</TableHead>
              <TableHead className="font-medium text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {boxes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No boxes found. Add your first box to get started.
                </TableCell>
              </TableRow>
            ) : (
              boxes.map((box) => (
                <TableRow key={box.box_id} className="hover-elevate" data-testid={`row-box-${box.box_id}`}>
                  <TableCell className="font-mono text-sm">{box.box_id}</TableCell>
                  <TableCell className="font-medium">{box.name}</TableCell>
                  <TableCell>
                    <CategoryBadge category={box.category} />
                  </TableCell>
                  <TableCell>{box.level}</TableCell>
                  <TableCell className="text-center">{box.item_count ?? 0}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setQrModal({ open: true, box })}
                        data-testid={`button-qr-${box.box_id}`}
                      >
                        <QrCode className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onView?.(box)}
                        data-testid={`button-view-${box.box_id}`}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onEdit?.(box)}
                        data-testid={`button-edit-${box.box_id}`}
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

      {qrModal.box && (
        <QRModal
          open={qrModal.open}
          onOpenChange={(open) => setQrModal({ ...qrModal, open })}
          id={qrModal.box.box_id}
          name={qrModal.box.name}
          type="box"
        />
      )}
    </>
  );
}
