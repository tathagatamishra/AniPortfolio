import { createContext, useContext, useState, ReactNode } from "react";

// Define all data types
export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  affiliation: string;
  website: string;
  about: string;
  researchInterests: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  followers: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  organization: string;
  type: string;
  description: string;
}

export interface Experience {
  position: string;
  institution: string;
  department: string;
  location: string;
  period: string;
  responsibilities: string[];
  courses: string[];
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  thesis: string;
  advisor: string;
  achievements: string[];
}

export interface Project {
  title: string;
  status: string;
  funding: string;
  fundingAgency: string;
  duration: string;
  role: string;
  team: number;
  description: string;
  outcomes: string[];
  tags: string[];
}

export interface Publication {
  title: string;
  authors: string;
  journal: string;
  year: number;
  volume: string;
  pages: string;
  citations: number;
  impact: string;
  doi: string;
}

export interface ConferencePaper {
  title: string;
  authors: string;
  conference: string;
  year: number;
  location: string;
  type: string;
  citations: number;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  category: string;
  description: string;
}

export interface Conference {
  name: string;
  location: string;
  date: string;
  role: string;
  presentation: string;
  attendees: string;
  type: string;
}

export interface Workshop {
  name: string;
  organizer: string;
  location: string;
  date: string;
  duration: string;
  role: string;
  category: string;
  topics: string[];
}

interface DataContextType {
  personalInfo: PersonalInfo;
  setPersonalInfo: (info: PersonalInfo) => void;
  socialLinks: SocialLink[];
  setSocialLinks: (links: SocialLink[]) => void;
  timeline: TimelineEvent[];
  setTimeline: (events: TimelineEvent[]) => void;
  experiences: Experience[];
  setExperiences: (exp: Experience[]) => void;
  education: Education[];
  setEducation: (edu: Education[]) => void;
  projects: Project[];
  setProjects: (proj: Project[]) => void;
  publications: Publication[];
  setPublications: (pubs: Publication[]) => void;
  conferencePapers: ConferencePaper[];
  setConferencePapers: (papers: ConferencePaper[]) => void;
  certifications: Certification[];
  setCertifications: (certs: Certification[]) => void;
  conferences: Conference[];
  setConferences: (confs: Conference[]) => void;
  workshops: Workshop[];
  setWorkshops: (works: Workshop[]) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: "Dr. Aniruddha Sen",
    title: "Ph.D., Research Scientist & Educator",
    email: "dr.aniruddha.sen@university.edu",
    phone: "+1 (555) 123-4567",
    location: "Boston, Massachusetts, USA",
    affiliation: "Department of Computer Science, MIT",
    website: "www.aniruddhasen.com",
    about: "Dr. Aniruddha Sen is a distinguished researcher and educator with extensive experience in computational biology and machine learning. His work focuses on developing innovative algorithms for analyzing complex biological systems and understanding the mechanisms underlying various diseases. With numerous publications in top-tier journals and international conferences, Dr. Sen has made significant contributions to the field of bioinformatics and computational science.",
    researchInterests: [
      "Computational Biology and Bioinformatics",
      "Machine Learning and Artificial Intelligence",
      "Genomics and Proteomics Analysis",
      "Drug Discovery and Development",
      "Systems Biology and Network Analysis"
    ]
  });

  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([
    { name: "Google Scholar", url: "https://scholar.google.com", followers: "2,543 citations" },
    { name: "ResearchGate", url: "https://researchgate.net", followers: "RG Score: 24.8" },
    { name: "LinkedIn", url: "https://linkedin.com", followers: "1,234 connections" },
    { name: "GitHub", url: "https://github.com", followers: "567 followers" },
    { name: "Twitter", url: "https://twitter.com", followers: "891 followers" },
    { name: "YouTube", url: "https://youtube.com", followers: "1.2K subscribers" }
  ]);

  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [conferencePapers, setConferencePapers] = useState<ConferencePaper[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [conferences, setConferences] = useState<Conference[]>([]);
  const [workshops, setWorkshops] = useState<Workshop[]>([]);

  return (
    <DataContext.Provider
      value={{
        personalInfo,
        setPersonalInfo,
        socialLinks,
        setSocialLinks,
        timeline,
        setTimeline,
        experiences,
        setExperiences,
        education,
        setEducation,
        projects,
        setProjects,
        publications,
        setPublications,
        conferencePapers,
        setConferencePapers,
        certifications,
        setCertifications,
        conferences,
        setConferences,
        workshops,
        setWorkshops
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
