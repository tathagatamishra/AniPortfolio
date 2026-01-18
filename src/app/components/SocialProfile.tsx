import { Github, Linkedin, Twitter, Youtube, BookOpen, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { useData } from "@/app/context/DataContext";

export function SocialProfile() {
  const { socialLinks } = useData();

  const getIcon = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes("scholar")) return GraduationCap;
    if (lowerName.includes("research")) return BookOpen;
    if (lowerName.includes("linkedin")) return Linkedin;
    if (lowerName.includes("github")) return Github;
    if (lowerName.includes("twitter")) return Twitter;
    if (lowerName.includes("youtube")) return Youtube;
    return BookOpen;
  };

  const getColor = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes("scholar")) return "text-blue-600";
    if (lowerName.includes("research")) return "text-teal-600";
    if (lowerName.includes("linkedin")) return "text-blue-700";
    if (lowerName.includes("github")) return "text-gray-800";
    if (lowerName.includes("twitter")) return "text-sky-500";
    if (lowerName.includes("youtube")) return "text-red-600";
    return "text-primary";
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Social Profile</h2>
        <p className="text-muted-foreground">Connect with me on various platforms</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {socialLinks.map((link) => {
          const Icon = getIcon(link.name);
          const colorClass = getColor(link.name);
          
          return (
            <Card key={link.name} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-muted ${colorClass}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{link.name}</h3>
                      <p className="text-sm text-muted-foreground">{link.followers}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Visit
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Academic Profiles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold mb-2">ORCID iD</h4>
            <p className="text-sm text-muted-foreground mb-2">0000-0002-1234-5678</p>
            <p className="text-xs text-muted-foreground">
              Open Researcher and Contributor ID
            </p>
          </div>
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold mb-2">Scopus Author ID</h4>
            <p className="text-sm text-muted-foreground mb-2">57194123456</p>
            <p className="text-xs text-muted-foreground">
              H-Index: 18 | Total Citations: 2,543
            </p>
          </div>
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold mb-2">Web of Science ResearcherID</h4>
            <p className="text-sm text-muted-foreground mb-2">ABC-1234-2023</p>
            <p className="text-xs text-muted-foreground">
              Publications indexed in Web of Science Core Collection
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}