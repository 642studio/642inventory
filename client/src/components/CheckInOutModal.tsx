import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { LogIn, LogOut } from "lucide-react";
import { Item } from "./ItemTable";

const movementSchema = z.object({
  user: z.string().min(1, "User name is required"),
  project: z.string().optional(),
  notes: z.string().optional(),
});

type MovementFormData = z.infer<typeof movementSchema>;

interface CheckInOutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: Item | null;
  type: "checkin" | "checkout";
  onSubmit: (data: MovementFormData) => void;
  isLoading?: boolean;
}

export function CheckInOutModal({
  open,
  onOpenChange,
  item,
  type,
  onSubmit,
  isLoading,
}: CheckInOutModalProps) {
  const form = useForm<MovementFormData>({
    resolver: zodResolver(movementSchema),
    defaultValues: {
      user: "",
      project: "",
      notes: "",
    },
  });

  const handleSubmit = (data: MovementFormData) => {
    onSubmit(data);
    form.reset();
    onOpenChange(false);
  };

  const isCheckOut = type === "checkout";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid={`modal-${type}`}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {isCheckOut ? (
              <>
                <LogOut className="h-5 w-5" />
                Check Out Item
              </>
            ) : (
              <>
                <LogIn className="h-5 w-5" />
                Check In Item
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        {item && (
          <div className="rounded-md bg-muted p-3">
            <p className="font-medium">{item.name}</p>
            <p className="font-mono text-sm text-muted-foreground">{item.item_id}</p>
          </div>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="user"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {isCheckOut ? "Checked Out By" : "Returned By"}
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your name"
                      {...field}
                      data-testid="input-movement-user"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {isCheckOut && (
              <FormField
                control={form.control}
                name="project"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project (Optional)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Client Shoot"
                        {...field}
                        data-testid="input-movement-project"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Any additional notes..."
                      className="resize-none"
                      {...field}
                      data-testid="input-movement-notes"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                data-testid="button-cancel-movement"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                data-testid="button-confirm-movement"
              >
                {isLoading ? "Processing..." : isCheckOut ? "Check Out" : "Check In"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
