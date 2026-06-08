export interface Step {
  type: 'story' | 'info' | 'drill' | 'mission';
  id: string; // unique ID for tracking progress if needed
}

export interface StoryStep extends Step {
  type: 'story';
  speaker: string;
  text: string;
  choices?: { label: string; response: string }[];
}

export interface InfoStep extends Step {
  type: 'info';
  title: string;
  content: string;
  code?: string;
}

export interface DrillStep extends Step {
  type: 'drill';
  question: string;
  options: string[];
  answer: number; // index of correct option
  explanation: string;
}

export interface MissionStep extends Step {
  type: 'mission';
  missionType: 'fill' | 'build' | 'debug';
  title: string;
  prompt: string;
  referenceCode?: string;
  annotations?: string[];
  // For fill
  template?: string;
  answers?: string[];
  hints?: string[];
  // For build
  validationRegex?: string[];
  // For debug
  bugLines?: string[];
  bugLineNumber?: number; // 1-indexed
  bugFix?: string;
}

export interface Chapter {
  id: number;
  name: string;
  island: string;
  emoji: string;
  color: string;
  subtitle: string;
  steps: (StoryStep | InfoStep | DrillStep | MissionStep)[];
}
