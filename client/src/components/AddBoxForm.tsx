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
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package } from "lucide-react";

const boxSchema = z.object({
  name: z.string().min(1, "Name is required"),
  category: z.string().min(1, "Category is required"),
  level: z.string().min(1, "Level is required"),
  description: z.string().optional(),
});

type BoxFormData = z.infer<typeof boxSchema>;

interface AddBoxFormProps {
  onSubmit: (data: BoxFormData) => void;
  isLoading?: boolean;
}

const categories = [
  { value: "cables/video", label: "Cables - Video" },
  { value: "cables/audio", label: "Cables - Audio" },
  { value: "cables", label: "Cables - General" },
  { value: "pc", label: "PC Parts" },
  { value: "tools", label: "Tools" },
  { value: "audio", label: "Audio Equipment" },
  { value: "storage", label: "Storage" },
];

const levels = [
  { value: "A1", label: "Shelf A1" },
  { value: "A2", label: "Shelf A2" },
  { value: "A3", label: "Shelf A3" },
  { value: "B1", label: "Shelf B1" },
  { value: "B2", label: "Shelf B2" },
  { value: "B3", label: "Shelf B3" },
  { value: "C1", label: "Shelf C1" },
  { value: "C2", label: "Shelf C2" },
];

export function AddBoxForm({ onSubmit, isLoading }: AddBoxFormProps) {
  const form = useForm<BoxFormData>({
    resolver: zodResolver(boxSchema),
    defaultValues: {
      name: "",
      category: "",
      level: "",
      description: "",
    },
  });

  const handleSubmit = (data: BoxFormData) => {
    onSubmit(data);
    form.reset();
  };

  return (
    <Card data-testid="form-add-box">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          Add New Box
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
                  <FormLabel>Box Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., HDMI Cables Box"
                      {...field}
                      data-testid="input-box-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-box-category">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat.value} value={cat.value}>
                            {cat.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="level"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Shelf Level</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-box-level">
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {levels.map((lvl) => (
                          <SelectItem key={lvl.value} value={lvl.value}>
                            {lvl.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Additional details about this box..."
                      className="resize-none"
                      {...field}
                      data-testid="input-box-description"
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
              data-testid="button-submit-box"
            >
              {isLoading ? "Adding..." : "Add Box"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
