export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  role: string;
  techStack: string[];
  highlights: string[];
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  audio: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  content: string[];
}

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork?: boolean;
}

export interface ContactRequestBody {
  name: string;
  email: string;
  message: string;
}

export interface ContactResponse {
  ok: boolean;
  message: string;
  errors?: Partial<Record<keyof ContactRequestBody, string>>;
}