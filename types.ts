
export type LearningStyleType = 'Visual' | 'Auditory' | 'Reading' | 'Kinesthetic';

export interface AssessmentOption {
  text: string;
  category: LearningStyleType;
}

export interface AssessmentQuestion {
  id: number;
  scenario: string;
  options: AssessmentOption[];
}

export interface AssessmentResults {
  visual: number;
  auditory: number;
  reading: number;
  kinesthetic: number;
  dominantStyle: LearningStyleType;
}

export interface StudyPlan {
  title: string;
  days: {
    day: string;
    tasks: string[];
  }[];
  tips: string[];
}
