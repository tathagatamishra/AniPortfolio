import { useState } from "react";
import { useData, TimelineEvent } from "@/app/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export function TimelineAdmin() {
  const { timeline, setTimeline } = useData();
  const [events, setEvents] = useState<TimelineEvent[]>(timeline);

  const handleSave = () => {
    setTimeline(events);
    toast.success("Timeline updated successfully!");
  };

  const addEvent = () => {
    setEvents([...events, { year: "", title: "", organization: "", type: "work", description: "" }]);
  };

  const removeEvent = (index: number) => {
    setEvents(events.filter((_, i) => i !== index));
  };

  const updateEvent = (index: number, field: keyof TimelineEvent, value: string) => {
    const updated = [...events];
    updated[index] = { ...updated[index], [field]: value };
    setEvents(updated);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Edit Timeline</CardTitle>
          <Button onClick={addEvent} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Event
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {events.map((event, index) => (
          <Card key={index}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Event {index + 1}</h4>
                <Button onClick={() => removeEvent(index)} variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Year/Period</Label>
                  <Input
                    value={event.year}
                    onChange={(e) => updateEvent(index, "year", e.target.value)}
                    placeholder="e.g., 2023-Present"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Input
                    value={event.type}
                    onChange={(e) => updateEvent(index, "type", e.target.value)}
                    placeholder="work, education, award, publication"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Organization</Label>
                  <Input
                    value={event.organization}
                    onChange={(e) => updateEvent(index, "organization", e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={event.title}
                  onChange={(e) => updateEvent(index, "title", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={event.description}
                  onChange={(e) => updateEvent(index, "description", e.target.value)}
                  rows={3}
                />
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
