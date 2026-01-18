import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Award, Calendar, Building2 } from "lucide-react";

export function Certifications() {
  const certifications = [
    {
      name: "Advanced Machine Learning Specialization",
      issuer: "Stanford University",
      date: "December 2023",
      credentialId: "STAN-ML-2023-4567",
      category: "Machine Learning",
      description: "Comprehensive program covering deep learning, reinforcement learning, and neural networks."
    },
    {
      name: "Deep Learning for Genomics",
      issuer: "Cold Spring Harbor Laboratory",
      date: "August 2023",
      credentialId: "CSHL-DLG-2023-1234",
      category: "Bioinformatics",
      description: "Specialized training in applying deep learning techniques to genomic data analysis."
    },
    {
      name: "Project Management Professional (PMP)",
      issuer: "Project Management Institute",
      date: "May 2022",
      credentialId: "PMI-PMP-2022-8901",
      category: "Management",
      description: "Professional certification in project management methodologies and best practices."
    },
    {
      name: "Teaching Excellence Certificate",
      issuer: "Harvard Teaching Institute",
      date: "March 2022",
      credentialId: "HTI-TEC-2022-3456",
      category: "Education",
      description: "Advanced pedagogical training for university-level instruction."
    },
    {
      name: "Data Science Professional Certificate",
      issuer: "IBM",
      date: "November 2021",
      credentialId: "IBM-DS-2021-7890",
      category: "Data Science",
      description: "Comprehensive data science training including Python, SQL, and statistical analysis."
    },
    {
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "September 2021",
      credentialId: "AWS-SA-2021-2345",
      category: "Cloud Computing",
      description: "Professional certification in designing distributed systems on AWS."
    },
    {
      name: "Bioinformatics Specialization",
      issuer: "University of California, San Diego",
      date: "June 2020",
      credentialId: "UCSD-BIO-2020-6789",
      category: "Bioinformatics",
      description: "Specialized training in computational approaches to biological problems."
    },
    {
      name: "TensorFlow Developer Certificate",
      issuer: "Google",
      date: "April 2020",
      credentialId: "GOOGLE-TF-2020-4567",
      category: "Machine Learning",
      description: "Professional certification in building and deploying machine learning models with TensorFlow."
    },
    {
      name: "Research Ethics and Compliance",
      issuer: "National Institutes of Health",
      date: "January 2020",
      credentialId: "NIH-REC-2020-1234",
      category: "Research Ethics",
      description: "Certification in responsible conduct of research and ethical considerations."
    },
    {
      name: "Python for Data Science",
      issuer: "DataCamp",
      date: "October 2019",
      credentialId: "DC-PDS-2019-5678",
      category: "Programming",
      description: "Advanced Python programming for data analysis and scientific computing."
    }
  ];

  const categories = ["All", "Machine Learning", "Bioinformatics", "Management", "Education", "Data Science", "Cloud Computing", "Research Ethics", "Programming"];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Certifications</h2>
        <p className="text-muted-foreground">Professional certifications and credentials</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{certifications.length}</p>
              <p className="text-sm text-muted-foreground">Total Certifications</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">8</p>
              <p className="text-sm text-muted-foreground">Categories</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">10</p>
              <p className="text-sm text-muted-foreground">Issuers</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">2024</p>
              <p className="text-sm text-muted-foreground">Latest Year</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        {categories.map((category, index) => (
          <Badge key={index} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
            {category}
          </Badge>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certifications.map((cert, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg mb-1">{cert.name}</CardTitle>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="secondary">{cert.category}</Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{cert.issuer}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{cert.date}</span>
              </div>
              <div className="pt-2">
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </div>
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground">
                  Credential ID: <span className="font-mono">{cert.credentialId}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
