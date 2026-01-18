import { useState } from "react";
import { useData, SocialLink } from "@/app/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export function SocialLinksAdmin() {
  const { socialLinks, setSocialLinks } = useData();
  const [links, setLinks] = useState<SocialLink[]>(socialLinks);

  const handleSave = () => {
    setSocialLinks(links);
    toast.success("Social links updated successfully!");
  };

  const addLink = () => {
    setLinks([...links, { name: "", url: "", followers: "" }]);
  };

  const removeLink = (index: number) => {
    setLinks(links.filter((_, i) => i !== index));
  };

  const updateLink = (index: number, field: keyof SocialLink, value: string) => {
    const updated = [...links];
    updated[index] = { ...updated[index], [field]: value };
    setLinks(updated);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Edit Social Links</CardTitle>
          <Button onClick={addLink} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Link
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {links.map((link, index) => (
          <Card key={index}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Link {index + 1}</h4>
                <Button
                  onClick={() => removeLink(index)}
                  variant="outline"
                  size="sm"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Platform Name</Label>
                  <Input
                    value={link.name}
                    onChange={(e) => updateLink(index, "name", e.target.value)}
                    placeholder="e.g., Google Scholar"
                  />
                </div>
                <div className="space-y-2">
                  <Label>URL</Label>
                  <Input
                    value={link.url}
                    onChange={(e) => updateLink(index, "url", e.target.value)}
                    placeholder="https://..."
                  />
                </div>
                <div className="space-y-2">
                  <Label>Followers/Stats</Label>
                  <Input
                    value={link.followers}
                    onChange={(e) => updateLink(index, "followers", e.target.value)}
                    placeholder="e.g., 2,543 citations"
                  />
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
