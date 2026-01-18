import { useState } from "react";
import { useData, Project } from "@/app/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

export function ProjectsAdmin() {
  const { projects, setProjects } = useData();
  const [projectList, setProjectList] = useState<Project[]>(projects);

  const handleSave = () => {
    setProjects(projectList);
    toast.success("Projects updated successfully!");
  };

  const addProject = () => {
    setProjectList([...projectList, {
      title: "",
      status: "Active",
      funding: "",
      fundingAgency: "",
      duration: "",
      role: "",
      team: 0,
      description: "",
      outcomes: [""],
      tags: [""]
    }]);
  };

  const removeProject = (index: number) => {
    setProjectList(projectList.filter((_, i) => i !== index));
  };

  const updateProject = (index: number, field: keyof Project, value: any) => {
    const updated = [...projectList];
    updated[index] = { ...updated[index], [field]: value };
    setProjectList(updated);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Edit Research Projects</CardTitle>
          <Button onClick={addProject} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {projectList.map((project, index) => (
          <Card key={index}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">Project {index + 1}</h4>
                <Button onClick={() => removeProject(index)} variant="outline" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Remove
                </Button>
              </div>
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={project.title} onChange={(e) => updateProject(index, "title", e.target.value)} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Input value={project.status} onChange={(e) => updateProject(index, "status", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Funding</Label>
                  <Input value={project.funding} onChange={(e) => updateProject(index, "funding", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Team Size</Label>
                  <Input type="number" value={project.team} onChange={(e) => updateProject(index, "team", parseInt(e.target.value) || 0)} />
                </div>
                <div className="space-y-2">
                  <Label>Funding Agency</Label>
                  <Input value={project.fundingAgency} onChange={(e) => updateProject(index, "fundingAgency", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input value={project.duration} onChange={(e) => updateProject(index, "duration", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input value={project.role} onChange={(e) => updateProject(index, "role", e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={project.description} onChange={(e) => updateProject(index, "description", e.target.value)} rows={3} />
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
