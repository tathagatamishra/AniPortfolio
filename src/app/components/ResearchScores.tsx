import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { TrendingUp, BookOpen, Award, Users } from "lucide-react";

export function ResearchScores() {
  const metrics = [
    {
      label: "H-Index",
      value: 18,
      max: 25,
      icon: TrendingUp,
      color: "text-blue-600"
    },
    {
      label: "i10-Index",
      value: 24,
      max: 30,
      icon: BookOpen,
      color: "text-green-600"
    },
    {
      label: "Research Impact",
      value: 85,
      max: 100,
      icon: Award,
      color: "text-purple-600"
    },
    {
      label: "Collaboration Score",
      value: 92,
      max: 100,
      icon: Users,
      color: "text-orange-600"
    }
  ];

  const platforms = [
    {
      name: "Google Scholar",
      citations: 2543,
      hIndex: 18,
      i10Index: 24
    },
    {
      name: "Scopus",
      citations: 2234,
      hIndex: 17,
      i10Index: 22
    },
    {
      name: "Web of Science",
      citations: 2156,
      hIndex: 16,
      i10Index: 21
    },
    {
      name: "ResearchGate",
      citations: 2401,
      hIndex: 18,
      rgScore: 24.8
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Research Scores</h2>
        <p className="text-muted-foreground">Metrics and impact indicators</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg bg-muted ${metric.color}`}>
                  <metric.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                </div>
              </div>
              <Progress value={(metric.value / metric.max) * 100} className="h-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Citation Metrics by Platform</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {platforms.map((platform) => (
              <div key={platform.name} className="border rounded-lg p-4">
                <h3 className="font-semibold mb-3">{platform.name}</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Citations</p>
                    <p className="text-xl font-bold">{platform.citations.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">h-index</p>
                    <p className="text-xl font-bold">{platform.hIndex}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {platform.rgScore ? "RG Score" : "i10-index"}
                    </p>
                    <p className="text-xl font-bold">
                      {platform.rgScore || platform.i10Index}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Publication Impact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Average Citations per Paper</span>
              <span className="font-bold">42.3</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Field Citation Ratio</span>
              <span className="font-bold">1.8</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Relative Citation Impact</span>
              <span className="font-bold">2.1</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Top 10% Publications</span>
              <span className="font-bold">12</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Research Output</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Total Publications</span>
              <span className="font-bold">60</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Journal Articles</span>
              <span className="font-bold">38</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Conference Papers</span>
              <span className="font-bold">22</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Book Chapters</span>
              <span className="font-bold">5</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
