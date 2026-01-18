import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { BookOpen, ExternalLink, Quote } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";

export function Publications() {
  const journalPapers = [
    {
      title: "Deep Learning Approaches for Protein-Protein Interaction Prediction in Drug Discovery",
      authors: "Sen, A., Martinez, R., Chen, L., Johnson, M.",
      journal: "Nature Computational Science",
      year: 2024,
      volume: "4(2)",
      pages: "123-138",
      citations: 45,
      impact: "High Impact",
      doi: "10.1038/s43588-024-00001-1"
    },
    {
      title: "Single-Cell Transcriptomics Reveals Novel Cell States in Alzheimer's Disease",
      authors: "Sen, A., Thompson, K., Williams, S.",
      journal: "Cell",
      year: 2023,
      volume: "186(14)",
      pages: "2845-2862",
      citations: 128,
      impact: "High Impact",
      doi: "10.1016/j.cell.2023.05.034"
    },
    {
      title: "Network-Based Biomarker Discovery in Breast Cancer Using Multi-Omics Integration",
      authors: "Anderson, P., Sen, A., Davis, J., Brown, T.",
      journal: "Nature Medicine",
      year: 2023,
      volume: "29(3)",
      pages: "567-581",
      citations: 92,
      impact: "High Impact",
      doi: "10.1038/s41591-023-02345-6"
    },
    {
      title: "Machine Learning for Metagenomics: Methods and Applications",
      authors: "Sen, A., Kumar, V., Zhang, Y.",
      journal: "Genome Biology",
      year: 2022,
      volume: "23(1)",
      pages: "234",
      citations: 156,
      impact: "High Impact",
      doi: "10.1186/s13059-022-02789-4"
    }
  ];

  const conferencePapers = [
    {
      title: "Attention Mechanisms for Drug-Target Interaction Prediction",
      authors: "Sen, A., Lee, H., Park, J.",
      conference: "ISMB (Intelligent Systems for Molecular Biology)",
      year: 2024,
      location: "Montreal, Canada",
      type: "Oral Presentation",
      citations: 23
    },
    {
      title: "Graph Neural Networks for Biological Network Analysis",
      authors: "Sen, A., Rodriguez, M.",
      conference: "NeurIPS (Neural Information Processing Systems)",
      year: 2023,
      location: "New Orleans, USA",
      type: "Poster",
      citations: 34
    },
    {
      title: "Scalable Algorithms for Single-Cell Data Clustering",
      authors: "Wang, L., Sen, A., Miller, R.",
      conference: "RECOMB (Research in Computational Molecular Biology)",
      year: 2023,
      location: "Istanbul, Turkey",
      type: "Oral Presentation",
      citations: 41
    }
  ];

  const bookChapters = [
    {
      title: "Computational Methods in Systems Biology",
      authors: "Sen, A., Thompson, D.",
      book: "Handbook of Computational Biology",
      publisher: "Springer Nature",
      year: 2023,
      pages: "145-178",
      isbn: "978-3-030-12345-6"
    },
    {
      title: "Machine Learning Applications in Drug Discovery",
      authors: "Sen, A.",
      book: "AI in Healthcare: Theory and Practice",
      publisher: "MIT Press",
      year: 2022,
      pages: "234-267",
      isbn: "978-0-262-04567-8"
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Papers & Publications</h2>
        <p className="text-muted-foreground">Peer-reviewed research contributions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">60</p>
                <p className="text-sm text-muted-foreground">Total Publications</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Quote className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">2,543</p>
                <p className="text-sm text-muted-foreground">Citations</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold">18</p>
              <p className="text-sm text-muted-foreground">h-index</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold">24</p>
              <p className="text-sm text-muted-foreground">i10-index</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="journals" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="journals">Journal Articles</TabsTrigger>
          <TabsTrigger value="conferences">Conference Papers</TabsTrigger>
          <TabsTrigger value="books">Book Chapters</TabsTrigger>
        </TabsList>

        <TabsContent value="journals" className="space-y-4 mt-6">
          {journalPapers.map((paper, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{paper.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mb-2">{paper.authors}</p>
                    <div className="flex flex-wrap gap-2 items-center">
                      <Badge variant="outline">{paper.journal}</Badge>
                      <Badge variant="secondary">{paper.year}</Badge>
                      <Badge>{paper.impact}</Badge>
                      <span className="text-sm text-muted-foreground">
                        {paper.volume}, {paper.pages}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Citations</p>
                    <p className="text-2xl font-bold">{paper.citations}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">DOI: {paper.doi}</p>
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Paper
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="conferences" className="space-y-4 mt-6">
          {conferencePapers.map((paper, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{paper.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mb-2">{paper.authors}</p>
                    <div className="flex flex-wrap gap-2 items-center">
                      <Badge variant="outline">{paper.conference}</Badge>
                      <Badge variant="secondary">{paper.year}</Badge>
                      <Badge>{paper.type}</Badge>
                      <span className="text-sm text-muted-foreground">{paper.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Citations</p>
                    <p className="text-2xl font-bold">{paper.citations}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Paper
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="books" className="space-y-4 mt-6">
          {bookChapters.map((chapter, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg mb-2">{chapter.title}</CardTitle>
                <p className="text-sm text-muted-foreground mb-2">{chapter.authors}</p>
                <div className="flex flex-wrap gap-2 items-center">
                  <Badge variant="outline">{chapter.book}</Badge>
                  <Badge variant="secondary">{chapter.year}</Badge>
                  <span className="text-sm text-muted-foreground">{chapter.publisher}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">Pages: {chapter.pages}</p>
                <p className="text-sm text-muted-foreground">ISBN: {chapter.isbn}</p>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Chapter
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
