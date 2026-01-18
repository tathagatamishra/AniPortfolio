import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Building2, Calendar } from "lucide-react";

export function AcademicExperience() {
  const experiences = [
    {
      position: "Associate Professor",
      institution: "Massachusetts Institute of Technology",
      department: "Department of Computer Science",
      location: "Cambridge, MA, USA",
      period: "January 2023 - Present",
      responsibilities: [
        "Lead computational biology research group with 8 PhD students and 4 postdoctoral researchers",
        "Teach graduate-level courses in Bioinformatics and Machine Learning",
        "Serve as Director of the Computational Biology Initiative",
        "Supervise multiple research projects funded by NIH and NSF grants totaling $2.5M"
      ],
      courses: ["CS 6.047 Computational Biology", "CS 6.867 Machine Learning"]
    },
    {
      position: "Assistant Professor",
      institution: "Stanford University",
      department: "Department of Bioengineering",
      location: "Stanford, CA, USA",
      period: "August 2018 - December 2022",
      responsibilities: [
        "Established the Computational Systems Biology Laboratory",
        "Developed and taught courses in bioinformatics and computational methods",
        "Mentored 12 graduate students and 6 undergraduate researchers",
        "Published 24 peer-reviewed papers in high-impact journals",
        "Secured research funding exceeding $1.8M from various federal agencies"
      ],
      courses: ["BIOE 214 Principles of Cellular Systems", "BIOE 301 Computational Genomics"]
    },
    {
      position: "Postdoctoral Research Fellow",
      institution: "Harvard Medical School",
      department: "Department of Genetics",
      location: "Boston, MA, USA",
      period: "June 2015 - July 2018",
      responsibilities: [
        "Conducted research on machine learning applications in genomics",
        "Developed novel algorithms for analyzing single-cell RNA sequencing data",
        "Collaborated with clinical researchers on translational projects",
        "Mentored graduate students and contributed to grant writing",
        "Published 8 first-author papers in top-tier journals"
      ],
      courses: []
    },
    {
      position: "Graduate Research Assistant",
      institution: "University of California, Berkeley",
      department: "Computer Science Division",
      location: "Berkeley, CA, USA",
      period: "September 2010 - May 2015",
      responsibilities: [
        "Conducted doctoral research on network biology and computational methods",
        "Assisted in teaching undergraduate courses in algorithms and data structures",
        "Contributed to interdisciplinary research projects with biology department",
        "Presented research at international conferences"
      ],
      courses: ["Teaching Assistant: CS 61B Data Structures", "Teaching Assistant: CS 170 Algorithms"]
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Academic Experience</h2>
        <p className="text-muted-foreground">Teaching and research positions</p>
      </div>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">{exp.position}</CardTitle>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building2 className="h-4 w-4" />
                      <span className="font-semibold">{exp.institution}</span>
                    </div>
                    <p className="text-sm text-muted-foreground ml-6">{exp.department}</p>
                    <p className="text-sm text-muted-foreground ml-6">{exp.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{exp.period}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Key Responsibilities:</h4>
                <ul className="space-y-2">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {exp.courses.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2">Courses Taught:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.courses.map((course, idx) => (
                      <Badge key={idx} variant="secondary">
                        {course}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
