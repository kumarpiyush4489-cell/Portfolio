export interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface Project {
  title: string;
  subtitle: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  performance: string;
}

export interface ResumeData {
  name: string;
  location: string;
  contact: string;
  email: string;
  education: Education;
  experience: Experience[];
  projects: Project[];
  skills: {
    product: string;
    data: string;
    technical: string;
  };
  certifications: string[];
}