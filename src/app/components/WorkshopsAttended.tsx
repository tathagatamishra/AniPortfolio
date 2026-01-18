import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { MapPin, Calendar, Clock, GraduationCap } from "lucide-react";

export function WorkshopsAttended() {
  const workshops = [
    {
      name: "Advanced Deep Learning for Bioinformatics",
      organizer: "Cold Spring Harbor Laboratory",
      location: "Cold Spring Harbor, NY, USA",
      date: "June 12-18, 2024",
      duration: "7 days",
      role: "Participant",
      category: "Technical",
      topics: ["Deep Learning", "Genomics", "Protein Structure", "Neural Networks"]
    },
    {
      name: "Single-Cell RNA-Seq Data Analysis",
      organizer: "European Bioinformatics Institute",
      location: "Cambridge, UK",
      date: "March 20-24, 2024",
      duration: "5 days",
      role: "Instructor",
      category: "Technical",
      topics: ["Single-Cell Analysis", "Clustering", "Trajectory Inference", "Visualization"]
    },
    {
      name: "Grant Writing for Scientists",
      organizer: "National Science Foundation",
      location: "Washington DC, USA",
      date: "January 15-16, 2024",
      duration: "2 days",
      role: "Participant",
      category: "Professional Development",
      topics: ["Grant Writing", "Research Funding", "Proposal Development", "Budget Planning"]
    },
    {
      name: "Machine Learning in Drug Discovery",
      organizer: "MIT Computational Biology",
      location: "Cambridge, MA, USA",
      date: "November 8-10, 2023",
      duration: "3 days",
      role: "Co-Organizer",
      category: "Technical",
      topics: ["Drug Discovery", "QSAR", "Molecular Modeling", "Virtual Screening"]
    },
    {
      name: "Network Biology and Systems Medicine",
      organizer: "Harvard Medical School",
      location: "Boston, MA, USA",
      date: "September 25-28, 2023",
      duration: "4 days",
      role: "Invited Speaker",
      category: "Technical",
      topics: ["Network Analysis", "Systems Biology", "Disease Networks", "Multi-Omics"]
    },
    {
      name: "Teaching Excellence in STEM",
      organizer: "Stanford Teaching Center",
      location: "Stanford, CA, USA",
      date: "August 14-16, 2023",
      duration: "3 days",
      role: "Participant",
      category: "Teaching",
      topics: ["Pedagogy", "Active Learning", "Course Design", "Assessment Strategies"]
    },
    {
      name: "Python for Scientific Computing",
      organizer: "SciPy Conference",
      location: "Austin, TX, USA",
      date: "July 10-13, 2023",
      duration: "4 days",
      role: "Tutorial Leader",
      category: "Technical",
      topics: ["Python", "NumPy", "Pandas", "Matplotlib", "Scientific Computing"]
    },
    {
      name: "Ethics in AI and Machine Learning",
      organizer: "ACM",
      location: "Virtual",
      date: "May 5-6, 2023",
      duration: "2 days",
      role: "Participant",
      category: "Ethics",
      topics: ["AI Ethics", "Bias in ML", "Responsible AI", "Privacy"]
    },
    {
      name: "Metagenomics and Microbiome Analysis",
      organizer: "UC San Diego",
      location: "San Diego, CA, USA",
      date: "April 17-21, 2023",
      duration: "5 days",
      role: "Instructor",
      category: "Technical",
      topics: ["Metagenomics", "16S rRNA", "Microbiome", "QIIME2"]
    },
    {
      name: "Advanced Statistics for Biologists",
      organizer: "Cold Spring Harbor Laboratory",
      location: "Cold Spring Harbor, NY, USA",
      date: "March 6-10, 2023",
      duration: "5 days",
      role: "Participant",
      category: "Technical",
      topics: ["Statistical Methods", "Hypothesis Testing", "Experimental Design", "R Programming"]
    },
    {
      name: "Leadership in Academic Research",
      organizer: "NIH Office of Intramural Training & Education",
      location: "Bethesda, MD, USA",
      date: "January 23-25, 2023",
      duration: "3 days",
      role: "Participant",
      category: "Professional Development",
      topics: ["Leadership", "Team Management", "Mentoring", "Career Development"]
    },
    {
      name: "CRISPR and Gene Editing Technologies",
      organizer: "Broad Institute",
      location: "Cambridge, MA, USA",
      date: "November 14-17, 2022",
      duration: "4 days",
      role: "Participant",
      category: "Technical",
      topics: ["CRISPR", "Gene Editing", "Genome Engineering", "Therapeutic Applications"]
    }
  ];

  const categories = ["All", "Technical", "Professional Development", "Teaching", "Ethics"];
  
  const stats = {
    total: workshops.length,
    asInstructor: workshops.filter(w => w.role.includes("Instructor") || w.role.includes("Organizer") || w.role.includes("Speaker")).length,
    technical: workshops.filter(w => w.category === "Technical").length,
    totalDays: workshops.reduce((sum, w) => sum + parseInt(w.duration), 0)
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Workshops Attended</h2>
        <p className="text-muted-foreground">Professional development and technical training</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{stats.total}</p>
            <p className="text-sm text-muted-foreground">Total Workshops</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{stats.asInstructor}</p>
            <p className="text-sm text-muted-foreground">As Instructor/Speaker</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{stats.technical}</p>
            <p className="text-sm text-muted-foreground">Technical Workshops</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{stats.totalDays}</p>
            <p className="text-sm text-muted-foreground">Total Training Days</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category, index) => (
          <Badge key={index} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
            {category}
          </Badge>
        ))}
      </div>

      <div className="space-y-4">
        {workshops.map((workshop, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <CardTitle className="text-lg">{workshop.name}</CardTitle>
                    <Badge variant={workshop.role.includes("Instructor") || workshop.role.includes("Organizer") || workshop.role.includes("Speaker") ? "default" : "secondary"}>
                      {workshop.role}
                    </Badge>
                    <Badge variant="outline">{workshop.category}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <GraduationCap className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{workshop.organizer}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{workshop.location}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{workshop.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{workshop.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <p className="text-sm font-semibold mb-2">Topics Covered:</p>
                <div className="flex flex-wrap gap-2">
                  {workshop.topics.map((topic, idx) => (
                    <Badge key={idx} variant="secondary">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
