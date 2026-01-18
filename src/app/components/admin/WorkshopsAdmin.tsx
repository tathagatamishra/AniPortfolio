import { useState } from "react";
import { useData, Workshop } from "@/app/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export function WorkshopsAdmin() {
  const { workshops, setWorkshops } = useData();
  const [works, setWorks] = useState<Workshop[]>(workshops);

  const handleSave = () => {
    setWorkshops(works);
    toast.success("Workshops updated successfully!");
  };

  const addWorkshop = () => {
    setWorks([...works, {
      name: "",
      organizer: "",
      location: "",
      date: "",
      duration: "",
      role: "",
      category: "",
      topics: [""]
    }]);
  };

  const removeWorkshop = (index: number) => {
    setWorks(works.filter((_, i) => i !== index));
  };

  const updateWorkshop = (index: number, field: keyof Workshop, value: any) => {
    const updated = [...works];
    updated[index] = { ...updated[index], [field]: value };
    setWorks(updated);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Edit Workshops</CardTitle>
          <Button onClick={addWorkshop} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Workshop
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {works.map((workshop, index) => (
          <Card key={index}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Workshop {index + 1}</h4>
                <Button onClick={() => removeWorkshop(index)} variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
              <div className="space-y-2">
                <Label>Name</Label>
                <Input value={workshop.name} onChange={(e) => updateWorkshop(index, "name", e.target.value)} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Organizer</Label>
                  <Input value={workshop.organizer} onChange={(e) => updateWorkshop(index, "organizer", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input value={workshop.location} onChange={(e) => updateWorkshop(index, "location", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input value={workshop.date} onChange={(e) => updateWorkshop(index, "date", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input value={workshop.duration} onChange={(e) => updateWorkshop(index, "duration", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input value={workshop.role} onChange={(e) => updateWorkshop(index, "role", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input value={workshop.category} onChange={(e) => updateWorkshop(index, "category", e.target.value)} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Button onClick={handleSave} className="w-full">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </CardContent>
    </Card>
  );
}
