import { useState } from "react";
import { useData, Experience } from "@/app/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export function ExperiencesAdmin() {
  const { experiences, setExperiences } = useData();
  const [exps, setExps] = useState<Experience[]>(experiences);

  const handleSave = () => {
    setExperiences(exps);
    toast.success("Experiences updated successfully!");
  };

  const addExperience = () => {
    setExps([...exps, {
      position: "",
      institution: "",
      department: "",
      location: "",
      period: "",
      responsibilities: [""],
      courses: [""]
    }]);
  };

  const removeExperience = (index: number) => {
    setExps(exps.filter((_, i) => i !== index));
  };

  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    const updated = [...exps];
    updated[index] = { ...updated[index], [field]: value };
    setExps(updated);
  };

  const addResponsibility = (expIndex: number) => {
    const updated = [...exps];
    updated[expIndex].responsibilities.push("");
    setExps(updated);
  };

  const removeResponsibility = (expIndex: number, respIndex: number) => {
    const updated = [...exps];
    updated[expIndex].responsibilities = updated[expIndex].responsibilities.filter((_, i) => i !== respIndex);
    setExps(updated);
  };

  const updateResponsibility = (expIndex: number, respIndex: number, value: string) => {
    const updated = [...exps];
    updated[expIndex].responsibilities[respIndex] = value;
    setExps(updated);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Edit Academic Experiences</CardTitle>
          <Button onClick={addExperience} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Experience
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {exps.map((exp, expIndex) => (
          <Card key={expIndex}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Experience {expIndex + 1}</h4>
                <Button onClick={() => removeExperience(expIndex)} variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Position</Label>
                  <Input
                    value={exp.position}
                    onChange={(e) => updateExperience(expIndex, "position", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Institution</Label>
                  <Input
                    value={exp.institution}
                    onChange={(e) => updateExperience(expIndex, "institution", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Input
                    value={exp.department}
                    onChange={(e) => updateExperience(expIndex, "department", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input
                    value={exp.location}
                    onChange={(e) => updateExperience(expIndex, "location", e.target.value)}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Period</Label>
                  <Input
                    value={exp.period}
                    onChange={(e) => updateExperience(expIndex, "period", e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Responsibilities</Label>
                  <Button onClick={() => addResponsibility(expIndex)} size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Add
                  </Button>
                </div>
                {exp.responsibilities.map((resp, respIndex) => (
                  <div key={respIndex} className="flex gap-2">
                    <Textarea
                      value={resp}
                      onChange={(e) => updateResponsibility(expIndex, respIndex, e.target.value)}
                      rows={2}
                    />
                    <Button
                      onClick={() => removeResponsibility(expIndex, respIndex)}
                      variant="outline"
                      size="icon"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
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
