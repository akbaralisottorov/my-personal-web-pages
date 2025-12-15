export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  year: string;
  image?: string;
  link?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  bg: string;
  text: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string; // Added for full article reading
  date: string;
  readTime: string;
  category: string;
  image: string;
}

export interface Comment {
  id: number;
  name: string;
  text: string;
  date: string;
}