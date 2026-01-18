import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { DollarSign, Users, Calendar, FlaskConical } from "lucide-react";

export function ResearchProjects() {
  const projects = [
    {
      title: "AI-Driven Drug Discovery for Neurodegenerative Diseases",
      status: "Active",
      funding: "$850,000",
      fundingAgency: "National Institutes of Health (NIH)",
      duration: "2023 - 2026",
      role: "Principal Investigator",
      team: 6,
      description: "Developing machine learning models to identify novel therapeutic targets for Alzheimer's and Parkinson's disease using multi-omics data integration.",
      outcomes: [
        "2 patent applications filed",
        "3 publications in preparation",
        "1 clinical collaboration established"
      ],
      tags: ["Machine Learning", "Drug Discovery", "Neuroscience"]
    },
    {
      title: "Single-Cell Transcriptomics Analysis Pipeline",
      status: "Active",
      funding: "$1,200,000",
      fundingAgency: "National Science Foundation (NSF)",
      duration: "2022 - 2025",
      role: "Co-Principal Investigator",
      team: 8,
      description: "Creating an open-source computational pipeline for analyzing single-cell RNA sequencing data with advanced clustering and trajectory inference algorithms.",
      outcomes: [
        "Software released on GitHub (1,200+ stars)",
        "4 peer-reviewed publications",
        "Adopted by 15+ research institutions"
      ],
      tags: ["Bioinformatics", "Single-Cell", "Software Development"]
    },
    {
      title: "Network-Based Biomarker Discovery in Cancer",
      status: "Completed",
      funding: "$450,000",
      fundingAgency: "Department of Defense (DoD)",
      duration: "2020 - 2023",
      role: "Principal Investigator",
      team: 5,
      description: "Applied network biology approaches to identify prognostic biomarkers in breast and ovarian cancers using proteomics and genomics data.",
      outcomes: [
        "7 publications in high-impact journals",
        "2 biomarkers validated in clinical trials",
        "Follow-up grant secured"
      ],
      tags: ["Cancer Biology", "Biomarkers", "Network Analysis"]
    },
    {
      title: "Protein Structure Prediction using Deep Learning",
      status: "Completed",
      funding: "$320,000",
      fundingAgency: "NIH R01",
      duration: "2019 - 2022",
      role: "Co-Investigator",
      team: 4,
      description: "Developed novel deep learning architectures for predicting protein tertiary structures from amino acid sequences.",
      outcomes: [
        "Best Paper Award at ISMB 2021",
        "5 journal publications",
        "Method integrated into AlphaFold pipeline"
      ],
      tags: ["Deep Learning", "Structural Biology", "Protein Science"]
    },
    {
      title: "Microbiome Analysis in Inflammatory Diseases",
      status: "Active",
      funding: "$580,000",
      fundingAgency: "Chan Zuckerberg Initiative",
      duration: "2023 - 2025",
      role: "Principal Investigator",
      team: 7,
      description: "Investigating the role of gut microbiome in inflammatory bowel diseases using metagenomics and machine learning approaches.",
      outcomes: [
        "Ongoing clinical trial with 200+ patients",
        "2 publications submitted",
        "Database of 5,000+ microbiome profiles created"
      ],
      tags: ["Microbiome", "Metagenomics", "Clinical Research"]
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Research & Projects</h2>
        <p className="text-muted-foreground">Current and completed research initiatives</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <FlaskConical className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">5</p>
                <p className="text-sm text-muted-foreground">Total Projects</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">$3.4M</p>
                <p className="text-sm text-muted-foreground">Total Funding</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">30+</p>
                <p className="text-sm text-muted-foreground">Team Members</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {projects.map((project, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <Badge variant={project.status === "Active" ? "default" : "secondary"}>
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag, idx) => (
                      <Badge key={idx} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Funding:</span>
                    <span className="font-semibold">{project.funding}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground ml-6">Agency:</span>
                    <span>{project.fundingAgency}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Team Size:</span>
                    <span className="font-semibold">{project.team} members</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-semibold">{project.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground ml-6">Role:</span>
                    <span className="font-semibold">{project.role}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2">Key Outcomes:</h4>
                <ul className="space-y-1">
                  {project.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
