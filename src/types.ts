export type AudienceType = "child" | "teen" | "adult" | "expert";

export interface AudienceProfile {
  id: AudienceType;
  label: string;
  emoji: string;
  description: string;
  tagline: string;
}

export interface LearningModule {
  id: "electricity" | "math" | "architecture" | "programming" | "databases" | "networks" | "cloud";
  title: string;
  shortTitle: string;
  icon: string; // lucide icon name
  description: string;
  colorClass: string; // tailwind color prefix like 'amber' or 'blue'
  gradientClass: string; // gradient classes
  coreQuestion: string; // default question for Gemini tutor
}
