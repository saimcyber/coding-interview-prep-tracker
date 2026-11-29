export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Topic {
  slug: string;
  name: string;
  description: string;
  icon: string;
}

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface Problem {
  id: string;
  title: string;
  topic: string; // slug of the topic
  difficulty: Difficulty;
  companies: string[];
  summary: string;
  description: string;
  examples: Example[];
  constraints: string[];
  hints: string[];
  estimatedMinutes: number;
}
