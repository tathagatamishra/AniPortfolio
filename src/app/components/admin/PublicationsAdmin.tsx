import { useState } from "react";
import { useData, Publication } from "@/app/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export function PublicationsAdmin() {
  const { publications, setPublications } = useData();
  const [pubs, setPubs] = useState<Publication[]>(publications);

  const handleSave = () => {
    setPublications(pubs);
    toast.success("Publications updated successfully!");
  };

  const addPublication = () => {
    setPubs([...pubs, {
      title: "",
      authors: "",
      journal: "",
      year: new Date().getFullYear(),
      volume: "",
      pages: "",
      citations: 0,
      impact: "",
      doi: ""
    }]);
  };

  const removePublication = (index: number) => {
    setPubs(pubs.filter((_, i) => i !== index));
  };

  const updatePublication = (index: number, field: keyof Publication, value: any) => {
    const updated = [...pubs];
    updated[index] = { ...updated[index], [field]: value };
    setPubs(updated);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Edit Publications</CardTitle>
          <Button onClick={addPublication} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Publication
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {pubs.map((pub, index) => (
          <Card key={index}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Publication {index + 1}</h4>
                <Button onClick={() => removePublication(index)} variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={pub.title} onChange={(e) => updatePublication(index, "title", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Authors</Label>
                <Input value={pub.authors} onChange={(e) => updatePublication(index, "authors", e.target.value)} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Journal</Label>
                  <Input value={pub.journal} onChange={(e) => updatePublication(index, "journal", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Year</Label>
                  <Input type="number" value={pub.year} onChange={(e) => updatePublication(index, "year", parseInt(e.target.value))} />
                </div>
                <div className="space-y-2">
                  <Label>Citations</Label>
                  <Input type="number" value={pub.citations} onChange={(e) => updatePublication(index, "citations", parseInt(e.target.value) || 0)} />
                </div>
                <div className="space-y-2">
                  <Label>Volume</Label>
                  <Input value={pub.volume} onChange={(e) => updatePublication(index, "volume", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Pages</Label>
                  <Input value={pub.pages} onChange={(e) => updatePublication(index, "pages", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Impact</Label>
                  <Input value={pub.impact} onChange={(e) => updatePublication(index, "impact", e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>DOI</Label>
                <Input value={pub.doi} onChange={(e) => updatePublication(index, "doi", e.target.value)} />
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
