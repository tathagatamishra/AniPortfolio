import { useState } from "react";
import { useData, Education } from "@/app/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export function EducationAdmin() {
  const { education, setEducation } = useData();
  const [eduList, setEduList] = useState<Education[]>(education);

  const handleSave = () => {
    setEducation(eduList);
    toast.success("Education updated successfully!");
  };

  const addEducation = () => {
    setEduList([...eduList, {
      degree: "",
      field: "",
      institution: "",
      location: "",
      year: "",
      thesis: "",
      advisor: "",
      achievements: [""]
    }]);
  };

  const removeEducation = (index: number) => {
    setEduList(eduList.filter((_, i) => i !== index));
  };

  const updateEducation = (index: number, field: keyof Education, value: any) => {
    const updated = [...eduList];
    updated[index] = { ...updated[index], [field]: value };
    setEduList(updated);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Edit Education</CardTitle>
          <Button onClick={addEducation} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Education
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {eduList.map((edu, index) => (
          <Card key={index}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Education {index + 1}</h4>
                <Button onClick={() => removeEducation(index)} variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Degree</Label>
                  <Input value={edu.degree} onChange={(e) => updateEducation(index, "degree", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Field</Label>
                  <Input value={edu.field} onChange={(e) => updateEducation(index, "field", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Institution</Label>
                  <Input value={edu.institution} onChange={(e) => updateEducation(index, "institution", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input value={edu.location} onChange={(e) => updateEducation(index, "location", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Year</Label>
                  <Input value={edu.year} onChange={(e) => updateEducation(index, "year", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Advisor</Label>
                  <Input value={edu.advisor} onChange={(e) => updateEducation(index, "advisor", e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Thesis</Label>
                <Textarea value={edu.thesis} onChange={(e) => updateEducation(index, "thesis", e.target.value)} rows={2} />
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
