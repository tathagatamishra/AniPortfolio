import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { MapPin, Calendar, Users, Presentation } from "lucide-react";

export function ConferencesAttended() {
  const conferences = [
    {
      name: "ISMB 2024 - Intelligent Systems for Molecular Biology",
      location: "Montreal, Canada",
      date: "July 14-18, 2024",
      role: "Keynote Speaker",
      presentation: "AI-Driven Approaches in Modern Drug Discovery",
      attendees: "1,500+",
      type: "International"
    },
    {
      name: "NeurIPS 2023 - Neural Information Processing Systems",
      location: "New Orleans, USA",
      date: "December 10-16, 2023",
      role: "Poster Presenter",
      presentation: "Graph Neural Networks for Biological Network Analysis",
      attendees: "15,000+",
      type: "International"
    },
    {
      name: "RECOMB 2023 - Research in Computational Molecular Biology",
      location: "Istanbul, Turkey",
      date: "April 16-19, 2023",
      role: "Oral Presenter",
      presentation: "Scalable Algorithms for Single-Cell Data Analysis",
      attendees: "800+",
      type: "International"
    },
    {
      name: "AACR Annual Meeting 2023",
      location: "Orlando, USA",
      date: "April 14-19, 2023",
      role: "Session Chair",
      presentation: "Network-Based Biomarker Discovery in Cancer",
      attendees: "10,000+",
      type: "International"
    },
    {
      name: "ASHG 2022 - American Society of Human Genetics",
      location: "Los Angeles, USA",
      date: "October 25-29, 2022",
      role: "Invited Speaker",
      presentation: "Machine Learning in Genomic Medicine",
      attendees: "8,000+",
      type: "International"
    },
    {
      name: "ICML 2022 - International Conference on Machine Learning",
      location: "Baltimore, USA",
      date: "July 17-23, 2022",
      role: "Workshop Organizer",
      presentation: "Machine Learning for Healthcare Workshop",
      attendees: "12,000+",
      type: "International"
    },
    {
      name: "ECCB 2022 - European Conference on Computational Biology",
      location: "Sitges, Spain",
      date: "September 18-22, 2022",
      role: "Panel Member",
      presentation: "Future of AI in Bioinformatics Panel Discussion",
      attendees: "1,200+",
      type: "International"
    },
    {
      name: "PSB 2022 - Pacific Symposium on Biocomputing",
      location: "Hawaii, USA",
      date: "January 3-7, 2022",
      role: "Oral Presenter",
      presentation: "Deep Learning for Protein Structure Prediction",
      attendees: "600+",
      type: "International"
    },
    {
      name: "ISMB 2021",
      location: "Virtual Conference",
      date: "July 25-30, 2021",
      role: "Best Paper Award",
      presentation: "Novel Architectures for Protein Folding Prediction",
      attendees: "2,000+",
      type: "International"
    },
    {
      name: "ACM-BCB 2021 - Bioinformatics, Computational Biology, and Health Informatics",
      location: "Virtual Conference",
      date: "August 1-4, 2021",
      role: "Program Committee",
      presentation: "Served as reviewer and session chair",
      attendees: "500+",
      type: "International"
    },
    {
      name: "AAAI 2021 - Association for the Advancement of Artificial Intelligence",
      location: "Virtual Conference",
      date: "February 2-9, 2021",
      role: "Oral Presenter",
      presentation: "Transfer Learning in Computational Biology",
      attendees: "9,000+",
      type: "International"
    },
    {
      name: "Cold Spring Harbor - Genome Informatics",
      location: "Cold Spring Harbor, USA",
      date: "October 27-31, 2020",
      role: "Invited Speaker",
      presentation: "Computational Methods for Single-Cell Analysis",
      attendees: "300+",
      type: "International"
    }
  ];

  const stats = {
    total: conferences.length,
    international: conferences.filter(c => c.type === "International").length,
    keynotes: conferences.filter(c => c.role.includes("Keynote") || c.role.includes("Invited")).length,
    awards: conferences.filter(c => c.role.includes("Award")).length
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Conferences Attended</h2>
        <p className="text-muted-foreground">International conferences and presentations</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{stats.total}</p>
            <p className="text-sm text-muted-foreground">Total Conferences</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{stats.international}</p>
            <p className="text-sm text-muted-foreground">International</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{stats.keynotes}</p>
            <p className="text-sm text-muted-foreground">Keynote/Invited</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{stats.awards}</p>
            <p className="text-sm text-muted-foreground">Awards</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {conferences.map((conference, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle className="text-lg">{conference.name}</CardTitle>
                    <Badge variant={conference.role.includes("Keynote") || conference.role.includes("Award") ? "default" : "secondary"}>
                      {conference.role}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{conference.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{conference.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{conference.attendees} attendees</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-2">
                <Presentation className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold mb-1">Presentation:</p>
                  <p className="text-sm text-muted-foreground">{conference.presentation}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
