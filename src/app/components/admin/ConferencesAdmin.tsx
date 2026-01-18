import { useState } from "react";
import { useData, Conference } from "@/app/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export function ConferencesAdmin() {
  const { conferences, setConferences } = useData();
  const [confs, setConfs] = useState<Conference[]>(conferences);

  const handleSave = () => {
    setConferences(confs);
    toast.success("Conferences updated successfully!");
  };

  const addConference = () => {
    setConfs([...confs, {
      name: "",
      location: "",
      date: "",
      role: "",
      presentation: "",
      attendees: "",
      type: "International"
    }]);
  };

  const removeConference = (index: number) => {
    setConfs(confs.filter((_, i) => i !== index));
  };

  const updateConference = (index: number, field: keyof Conference, value: string) => {
    const updated = [...confs];
    updated[index] = { ...updated[index], [field]: value };
    setConfs(updated);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Edit Conferences</CardTitle>
          <Button onClick={addConference} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Conference
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {confs.map((conf, index) => (
          <Card key={index}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Conference {index + 1}</h4>
                <Button onClick={() => removeConference(index)} variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
              <div className="space-y-2">
                <Label>Name</Label>
                <Input value={conf.name} onChange={(e) => updateConference(index, "name", e.target.value)} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input value={conf.location} onChange={(e) => updateConference(index, "location", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input value={conf.date} onChange={(e) => updateConference(index, "date", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input value={conf.role} onChange={(e) => updateConference(index, "role", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Attendees</Label>
                  <Input value={conf.attendees} onChange={(e) => updateConference(index, "attendees", e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Presentation</Label>
                <Input value={conf.presentation} onChange={(e) => updateConference(index, "presentation", e.target.value)} />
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
