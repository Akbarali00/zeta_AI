
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type ProgrammingLanguage = 
  | 'Auto-Detect'
  | 'JavaScript' 
  | 'Python' 
  | 'Java' 
  | 'C++' 
  | 'C#' 
  | 'Ruby' 
  | 'TypeScript' 
  | 'Go' 
  | 'Swift' 
  | 'HTML/CSS' 
  | 'React' 
  | 'SQL';

export interface Step {
  stepNumber: number;
  explanation: string;
}

export interface ExplanationData {
  summary: string;
  steps: Step[];
  analogy: {
    title: string;
    description: string;
  };
  exampleScenario: string;
  importantConcepts: string[];
  visualImagination: string;
  detectedLanguage?: string;
}

export interface CodeTeacherState {
  code: string;
  language: ProgrammingLanguage;
  difficulty: Difficulty;
  isAnalyzing: boolean;
  explanation: ExplanationData | null;
  error: string | null;
}
