import { useState } from "react";
import { useData, Certification } from "@/app/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export function CertificationsAdmin() {
  const { certifications, setCertifications } = useData();
  const [certs, setCerts] = useState<Certification[]>(certifications);

  const handleSave = () => {
    setCertifications(certs);
    toast.success("Certifications updated successfully!");
  };

  const addCertification = () => {
    setCerts([...certs, {
      name: "",
      issuer: "",
      date: "",
      credentialId: "",
      category: "",
      description: ""
    }]);
  };

  const removeCertification = (index: number) => {
    setCerts(certs.filter((_, i) => i !== index));
  };

  const updateCertification = (index: number, field: keyof Certification, value: string) => {
    const updated = [...certs];
    updated[index] = { ...updated[index], [field]: value };
    setCerts(updated);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Edit Certifications</CardTitle>
          <Button onClick={addCertification} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Certification
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {certs.map((cert, index) => (
          <Card key={index}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Certification {index + 1}</h4>
                <Button onClick={() => removeCertification(index)} variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label>Name</Label>
                  <Input value={cert.name} onChange={(e) => updateCertification(index, "name", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Issuer</Label>
                  <Input value={cert.issuer} onChange={(e) => updateCertification(index, "issuer", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input value={cert.date} onChange={(e) => updateCertification(index, "date", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Credential ID</Label>
                  <Input value={cert.credentialId} onChange={(e) => updateCertification(index, "credentialId", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input value={cert.category} onChange={(e) => updateCertification(index, "category", e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={cert.description} onChange={(e) => updateCertification(index, "description", e.target.value)} rows={2} />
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
