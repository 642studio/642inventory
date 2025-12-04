import { useState } from "react";
import { useLocation } from "wouter";
import { AddBoxForm } from "@/components/AddBoxForm";
import { useToast } from "@/hooks/use-toast";

export default function AddBoxPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: {
    name: string;
    category: string;
    level: string;
    description?: string;
  }) => {
    setIsLoading(true);
    
    // todo: remove mock functionality - replace with API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const boxId = `C-${data.category.split("/")[0].toUpperCase().slice(0, 3)}-${String(Math.floor(Math.random() * 99) + 1).padStart(2, "0")}`;
    
    toast({
      title: "Box Created",
      description: `${data.name} (${boxId}) has been added to inventory.`,
    });
    
    setIsLoading(false);
    setLocation("/boxes");
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Add New Box</h1>
        <p className="text-muted-foreground">Create a new storage container for your equipment</p>
      </div>
      
      <AddBoxForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}
