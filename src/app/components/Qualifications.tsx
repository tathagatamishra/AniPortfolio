import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { GraduationCap, Award } from "lucide-react";
import { Badge } from "@/app/components/ui/badge";

export function Qualifications() {
  const education = [
    {
      degree: "Doctor of Philosophy (Ph.D.)",
      field: "Computer Science",
      institution: "University of California, Berkeley",
      location: "Berkeley, CA, USA",
      year: "2010 - 2015",
      thesis: "Advanced Algorithms for Biological Network Analysis and Disease Modeling",
      advisor: "Prof. Michael Jordan",
      achievements: [
        "Berkeley Fellowship Award",
        "Outstanding Graduate Student Researcher Award",
        "Published 6 papers during doctoral studies"
      ]
    },
    {
      degree: "Bachelor of Science (B.Sc.)",
      field: "Computer Science and Engineering",
      institution: "Indian Institute of Technology, Delhi",
      location: "New Delhi, India",
      year: "2006 - 2010",
      thesis: "Machine Learning Approaches to Protein Function Prediction",
      advisor: "Prof. Amitabha Mukerjee",
      achievements: [
        "Gold Medalist - Class of 2010",
        "Dean's List all semesters",
        "Best Undergraduate Thesis Award"
      ]
    }
  ];

  const certifications = [
    "Advanced Machine Learning Specialization - Stanford University",
    "Deep Learning for Genomics - Cold Spring Harbor Laboratory",
    "Project Management in Research - PMI Certification",
    "Teaching Excellence Certificate - Harvard Teaching Institute"
  ];

  const skills = {
    programming: [
      "Python", "R", "Java", "C++", "JavaScript", "MATLAB"
    ],
    tools: [
      "TensorFlow", "PyTorch", "scikit-learn", "BioPython", "Galaxy", "Cytoscape"
    ],
    techniques: [
      "Machine Learning", "Deep Learning", "Statistical Analysis", "Network Biology",
      "Genomics", "Proteomics", "Single-cell Analysis", "Drug Discovery"
    ],
    databases: [
      "SQL", "MongoDB", "Neo4j", "PostgreSQL"
    ]
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Qualifications</h2>
        <p className="text-muted-foreground">Education, certifications, and expertise</p>
      </div>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl mb-1">{edu.degree}</CardTitle>
                  <p className="text-lg text-muted-foreground">{edu.field}</p>
                  <div className="mt-2">
                    <p className="font-semibold">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground">{edu.location}</p>
                    <p className="text-sm text-muted-foreground">{edu.year}</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h4 className="font-semibold text-sm mb-1">Thesis:</h4>
                <p className="text-sm text-muted-foreground italic">{edu.thesis}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-1">Advisor:</h4>
                <p className="text-sm text-muted-foreground">{edu.advisor}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-2">Achievements:</h4>
                <ul className="space-y-1">
                  {edu.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Award className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Professional Certifications</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {certifications.map((cert, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span className="text-muted-foreground">{cert}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Technical Skills & Expertise</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Programming Languages</h4>
            <div className="flex flex-wrap gap-2">
              {skills.programming.map((skill, index) => (
                <Badge key={index} variant="outline">{skill}</Badge>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Tools & Frameworks</h4>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((skill, index) => (
                <Badge key={index} variant="outline">{skill}</Badge>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Research Techniques</h4>
            <div className="flex flex-wrap gap-2">
              {skills.techniques.map((skill, index) => (
                <Badge key={index} variant="outline">{skill}</Badge>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Databases</h4>
            <div className="flex flex-wrap gap-2">
              {skills.databases.map((skill, index) => (
                <Badge key={index} variant="outline">{skill}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
