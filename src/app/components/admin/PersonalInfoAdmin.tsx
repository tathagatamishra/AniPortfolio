import { useState } from "react";
import { useData } from "@/app/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export function PersonalInfoAdmin() {
  const { personalInfo, setPersonalInfo } = useData();
  const [formData, setFormData] = useState(personalInfo);

  const handleSave = () => {
    setPersonalInfo(formData);
    toast.success("Personal information updated successfully!");
  };

  const addResearchInterest = () => {
    setFormData({
      ...formData,
      researchInterests: [...formData.researchInterests, ""]
    });
  };

  const removeResearchInterest = (index: number) => {
    setFormData({
      ...formData,
      researchInterests: formData.researchInterests.filter((_, i) => i !== index)
    });
  };

  const updateResearchInterest = (index: number, value: string) => {
    const updated = [...formData.researchInterests];
    updated[index] = value;
    setFormData({ ...formData, researchInterests: updated });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Personal Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="affiliation">Affiliation</Label>
          <Input
            id="affiliation"
            value={formData.affiliation}
            onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="about">About</Label>
          <Textarea
            id="about"
            rows={5}
            value={formData.about}
            onChange={(e) => setFormData({ ...formData, about: e.target.value })}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Research Interests</Label>
            <Button onClick={addResearchInterest} size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add Interest
            </Button>
          </div>
          {formData.researchInterests.map((interest, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={interest}
                onChange={(e) => updateResearchInterest(index, e.target.value)}
                placeholder="Research interest"
              />
              <Button
                onClick={() => removeResearchInterest(index)}
                variant="outline"
                size="icon"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        <Button onClick={handleSave} className="w-full">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </CardContent>
    </Card>
  );
}
