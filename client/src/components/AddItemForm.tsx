import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tag, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Box } from "./BoxTable";

const itemSchema = z.object({
  name: z.string().min(1, "Name is required"),
  box_id: z.string().min(1, "Box is required"),
  condition: z.enum(["good", "fair", "poor"]),
  notes: z.string().optional(),
});

type ItemFormData = z.infer<typeof itemSchema>;

interface AddItemFormProps {
  boxes: Box[];
  onSubmit: (data: ItemFormData & { category: string }) => void;
  isLoading?: boolean;
}

function classifyItem(name: string): { category: string; confidence: "high" | "medium" | "low" } {
  const nameLower = name.toLowerCase();
  
  if (nameLower.includes("hdmi") || nameLower.includes("displayport") || nameLower.includes("vga") || nameLower.includes("dvi")) {
    return { category: "cables/video", confidence: "high" };
  }
  if (nameLower.includes("xlr") || nameLower.includes("trs") || nameLower.includes("rca") || nameLower.includes("audio")) {
    return { category: "cables/audio", confidence: "high" };
  }
  if (nameLower.includes("usb") || nameLower.includes("thunderbolt") || nameLower.includes("lightning") || nameLower.includes("ethernet")) {
    return { category: "cables", confidence: "high" };
  }
  if (nameLower.includes("nvme") || nameLower.includes("ssd") || nameLower.includes("ram") || nameLower.includes("gpu") || nameLower.includes("cpu") || nameLower.includes("motherboard")) {
    return { category: "pc", confidence: "high" };
  }
  if (nameLower.includes("screwdriver") || nameLower.includes("allen") || nameLower.includes("wrench") || nameLower.includes("plier") || nameLower.includes("drill")) {
    return { category: "tools", confidence: "high" };
  }
  if (nameLower.includes("mic") || nameLower.includes("speaker") || nameLower.includes("headphone") || nameLower.includes("amp")) {
    return { category: "audio", confidence: "high" };
  }
  if (nameLower.includes("cable") || nameLower.includes("cord") || nameLower.includes("wire")) {
    return { category: "cables", confidence: "medium" };
  }
  
  return { category: "uncategorized", confidence: "low" };
}

export function AddItemForm({ boxes, onSubmit, isLoading }: AddItemFormProps) {
  const form = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      name: "",
      box_id: "",
      condition: "good",
      notes: "",
    },
  });

  const itemName = form.watch("name");
  const classification = itemName ? classifyItem(itemName) : null;

  const handleSubmit = (data: ItemFormData) => {
    const category = classification?.category || "uncategorized";
    onSubmit({ ...data, category });
    form.reset();
  };

  const suggestedBox = classification
    ? boxes.find((b) => b.category === classification.category)
    : null;

  return (
    <Card data-testid="form-add-item">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Tag className="h-5 w-5" />
          Add New Item
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Item Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., HDMI Cable 2m"
                      {...field}
                      data-testid="input-item-name"
                    />
                  </FormControl>
                  {classification && classification.category !== "uncategorized" && (
                    <FormDescription className="flex items-center gap-2">
                      <Sparkles className="h-3 w-3 text-primary" />
                      <span>Auto-classified as</span>
                      <Badge variant="secondary" className="text-xs">
                        {classification.category}
                      </Badge>
                      {classification.confidence === "high" && (
                        <span className="text-xs text-muted-foreground">(high confidence)</span>
                      )}
                    </FormDescription>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="box_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Assign to Box</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger data-testid="select-item-box">
                          <SelectValue placeholder="Select box" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {boxes.map((box) => (
                          <SelectItem key={box.box_id} value={box.box_id}>
                            {box.name} ({box.box_id})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {suggestedBox && !field.value && (
                      <FormDescription className="flex items-center gap-2">
                        <span>Suggested:</span>
                        <button
                          type="button"
                          className="text-xs text-primary underline-offset-4 hover:underline"
                          onClick={() => form.setValue("box_id", suggestedBox.box_id)}
                          data-testid="button-use-suggested-box"
                        >
                          {suggestedBox.name}
                        </button>
                      </FormDescription>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="condition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Condition</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-item-condition">
                          <SelectValue placeholder="Select condition" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fair">Fair</SelectItem>
                        <SelectItem value="poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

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
                      data-testid="input-item-notes"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full sm:w-auto"
              disabled={isLoading}
              data-testid="button-submit-item"
            >
              {isLoading ? "Adding..." : "Add Item"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
