import { useState } from "react";
import { DataProvider } from "@/app/context/DataContext";
import { PersonalDetails } from "@/app/components/PersonalDetails";
import { SocialProfile } from "@/app/components/SocialProfile";
import { MyTimeline } from "@/app/components/MyTimeline";
import { ResearchScores } from "@/app/components/ResearchScores";
import { AcademicExperience } from "@/app/components/AcademicExperience";
import { Qualifications } from "@/app/components/Qualifications";
import { ResearchProjects } from "@/app/components/ResearchProjects";
import { Publications } from "@/app/components/Publications";
import { Certifications } from "@/app/components/Certifications";
import { ConferencesAttended } from "@/app/components/ConferencesAttended";
import { WorkshopsAttended } from "@/app/components/WorkshopsAttended";
import { AdminPanel } from "@/app/components/admin/AdminPanel";
import { 
  User, 
  Share2, 
  Clock, 
  TrendingUp, 
  Briefcase, 
  GraduationCap, 
  FlaskConical, 
  BookOpen, 
  Award,
  Users,
  Presentation,
  Menu,
  X,
  Settings
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { Toaster } from "@/app/components/ui/sonner";

type Page = 
  | "personal"
  | "social"
  | "timeline"
  | "scores"
  | "experience"
  | "qualifications"
  | "research"
  | "publications"
  | "certifications"
  | "conferences"
  | "workshops"
  | "admin";

function AppContent() {
  const [activePage, setActivePage] = useState<Page>("personal");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { id: "personal" as Page, label: "Personal Details", icon: User },
    { id: "social" as Page, label: "Social Profile", icon: Share2 },
    { id: "timeline" as Page, label: "My Timeline", icon: Clock },
    { id: "scores" as Page, label: "Research Scores", icon: TrendingUp },
    { id: "experience" as Page, label: "Academic Experience", icon: Briefcase },
    { id: "qualifications" as Page, label: "Qualifications", icon: GraduationCap },
    { id: "research" as Page, label: "Research & Projects", icon: FlaskConical },
    { id: "publications" as Page, label: "Papers & Publications", icon: BookOpen },
    { id: "certifications" as Page, label: "Certifications", icon: Award },
    { id: "conferences" as Page, label: "Conferences Attended", icon: Users },
    { id: "workshops" as Page, label: "Workshops Attended", icon: Presentation },
    { id: "admin" as Page, label: "Admin Panel", icon: Settings }
  ];

  const renderPage = () => {
    switch (activePage) {
      case "personal":
        return <PersonalDetails />;
      case "social":
        return <SocialProfile />;
      case "timeline":
        return <MyTimeline />;
      case "scores":
        return <ResearchScores />;
      case "experience":
        return <AcademicExperience />;
      case "qualifications":
        return <Qualifications />;
      case "research":
        return <ResearchProjects />;
      case "publications":
        return <Publications />;
      case "certifications":
        return <Certifications />;
      case "conferences":
        return <ConferencesAttended />;
      case "workshops":
        return <WorkshopsAttended />;
      case "admin":
        return <AdminPanel />;
      default:
        return <PersonalDetails />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div>
              <h1 className="text-xl font-bold">Dr. Aniruddha Sen</h1>
              <p className="text-sm text-muted-foreground hidden sm:block">Research Scientist & Educator</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Download CV
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar Navigation - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <nav className="space-y-1">
                {navigation.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      activePage === item.id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Mobile Sidebar */}
          {sidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)}>
              <div className="fixed inset-y-0 left-0 w-72 bg-background border-r shadow-lg" onClick={(e) => e.stopPropagation()}>
                <div className="p-4">
                  <h2 className="font-semibold mb-4">Navigation</h2>
                  <ScrollArea className="h-[calc(100vh-6rem)]">
                    <nav className="space-y-1">
                      {navigation.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActivePage(item.id);
                            setSidebarOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                            activePage === item.id
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <item.icon className="h-5 w-5 flex-shrink-0" />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </nav>
                  </ScrollArea>
                </div>
              </div>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <div className="max-w-5xl">
              {renderPage()}
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t mt-12 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 Dr. Aniruddha Sen. All rights reserved.</p>
          <p className="mt-2">Built with passion for science and education</p>
        </div>
      </footer>
      
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}
