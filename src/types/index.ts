export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'Fullstack' | 'Frontend' | 'Mobile' | 'Design' | 'AI';
  featured?: boolean;
  demoUrl?: string;
  githubUrl?: string;
  image: string;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: string; // e.g. "Advanced", "Proficient"
    iconName?: string;
  }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    tagline: string;
    bio: string;
    location: string;
    avatarUrl: string;
    availableForHire: boolean;
    social: {
      github?: string;
      linkedin?: string;
      twitter?: string;
      email?: string;
    };
    stats: {
      label: string;
      value: string;
    }[];
  };
  skills: SkillCategory[];
  projects: Project[];
  experiences: Experience[];
}
