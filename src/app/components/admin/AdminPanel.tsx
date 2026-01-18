import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { PersonalInfoAdmin } from "@/app/components/admin/PersonalInfoAdmin";
import { SocialLinksAdmin } from "@/app/components/admin/SocialLinksAdmin";
import { TimelineAdmin } from "@/app/components/admin/TimelineAdmin";
import { ExperiencesAdmin } from "@/app/components/admin/ExperiencesAdmin";
import { EducationAdmin } from "@/app/components/admin/EducationAdmin";
import { ProjectsAdmin } from "@/app/components/admin/ProjectsAdmin";
import { PublicationsAdmin } from "@/app/components/admin/PublicationsAdmin";
import { CertificationsAdmin } from "@/app/components/admin/CertificationsAdmin";
import { ConferencesAdmin } from "@/app/components/admin/ConferencesAdmin";
import { WorkshopsAdmin } from "@/app/components/admin/WorkshopsAdmin";
import { Settings } from "lucide-react";

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-primary/10">
          <Settings className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h2 className="text-3xl font-bold">Admin Panel</h2>
          <p className="text-muted-foreground">Manage all website content</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-6">
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="social">Social Links</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="publications">Publications</TabsTrigger>
          <TabsTrigger value="certifications">Certifications</TabsTrigger>
          <TabsTrigger value="conferences">Conferences</TabsTrigger>
          <TabsTrigger value="workshops">Workshops</TabsTrigger>
        </TabsList>

        <TabsContent value="personal">
          <PersonalInfoAdmin />
        </TabsContent>

        <TabsContent value="social">
          <SocialLinksAdmin />
        </TabsContent>

        <TabsContent value="timeline">
          <TimelineAdmin />
        </TabsContent>

        <TabsContent value="experience">
          <ExperiencesAdmin />
        </TabsContent>

        <TabsContent value="education">
          <EducationAdmin />
        </TabsContent>

        <TabsContent value="projects">
          <ProjectsAdmin />
        </TabsContent>

        <TabsContent value="publications">
          <PublicationsAdmin />
        </TabsContent>

        <TabsContent value="certifications">
          <CertificationsAdmin />
        </TabsContent>

        <TabsContent value="conferences">
          <ConferencesAdmin />
        </TabsContent>

        <TabsContent value="workshops">
          <WorkshopsAdmin />
        </TabsContent>
      </Tabs>
    </div>
  );
}
