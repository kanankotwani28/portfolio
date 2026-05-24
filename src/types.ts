export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'data-engineering' | 'ai-ml' | 'systems';
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  details: string;
  architectureDiagram?: string; // ASCII or visual representation
}

export interface TimelineItem {
  id: string;
  type: 'work' | 'school' | 'milestone';
  period: string;
  title: string;
  subtitle: string;
  details: string;
  tags: string[];
}

export interface DSAProblem {
  id: string;
  platform: 'LeetCode' | 'Codeforces' | 'AtCoder' | 'CodeChef';
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  problemUrl: string;
  timeComplexity: string;
  spaceComplexity: string;
  statement: string;
  approach: string[];
  codeSolution: string;
  language: string;
}

export interface BlogPost {
  id: string;
  title: string;
  publishedDate: string;
  readTime: string;
  description: string;
  content: string[];
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: 'Recruiter' | 'Developer' | 'AI Agent' | 'Visitor';
  content: string;
  avatarColor: string;
  date: string;
}
