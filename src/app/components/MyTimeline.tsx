import { Card, CardContent } from "@/app/components/ui/card";
import { GraduationCap, Briefcase, Award, BookOpen } from "lucide-react";

export function MyTimeline() {
  const timelineEvents = [
    {
      year: "2023-Present",
      title: "Associate Professor",
      organization: "Massachusetts Institute of Technology",
      type: "work",
      description: "Leading research in computational biology and mentoring graduate students."
    },
    {
      year: "2022",
      title: "Best Paper Award",
      organization: "International Conference on Bioinformatics",
      type: "award",
      description: "Recognized for groundbreaking work on protein structure prediction."
    },
    {
      year: "2018-2023",
      title: "Assistant Professor",
      organization: "Stanford University",
      type: "work",
      description: "Established the Computational Biology Lab and secured multiple research grants."
    },
    {
      year: "2020",
      title: "NSF CAREER Award",
      organization: "National Science Foundation",
      type: "award",
      description: "Awarded prestigious NSF CAREER grant for early-career faculty."
    },
    {
      year: "2015-2018",
      title: "Postdoctoral Fellow",
      organization: "Harvard Medical School",
      type: "work",
      description: "Research focused on machine learning applications in genomics."
    },
    {
      year: "2010-2015",
      title: "Ph.D. in Computer Science",
      organization: "University of California, Berkeley",
      type: "education",
      description: "Dissertation: Advanced Algorithms for Biological Network Analysis"
    },
    {
      year: "2014",
      title: "Published First Major Paper",
      organization: "Nature Computational Science",
      type: "publication",
      description: "First-author publication in a top-tier journal."
    },
    {
      year: "2006-2010",
      title: "B.Sc. in Computer Science",
      organization: "Indian Institute of Technology, Delhi",
      type: "education",
      description: "Graduated with honors, Gold Medalist"
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "education":
        return <GraduationCap className="h-5 w-5" />;
      case "work":
        return <Briefcase className="h-5 w-5" />;
      case "award":
        return <Award className="h-5 w-5" />;
      case "publication":
        return <BookOpen className="h-5 w-5" />;
      default:
        return <Briefcase className="h-5 w-5" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case "education":
        return "bg-blue-500";
      case "work":
        return "bg-green-500";
      case "award":
        return "bg-yellow-500";
      case "publication":
        return "bg-purple-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">My Timeline</h2>
        <p className="text-muted-foreground">A journey through my academic and professional career</p>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />

        <div className="space-y-8">
          {timelineEvents.map((event, index) => (
            <div key={index} className="relative pl-20">
              {/* Timeline dot */}
              <div className={`absolute left-5 top-6 h-6 w-6 rounded-full ${getColor(event.type)} flex items-center justify-center text-white`}>
                {getIcon(event.type)}
              </div>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                          {event.year}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg mb-1">{event.title}</h3>
                      <p className="text-muted-foreground font-medium mb-2">{event.organization}</p>
                      <p className="text-sm text-muted-foreground">{event.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
