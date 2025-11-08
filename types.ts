import type { ReactNode } from 'react';
import type { Chat } from '@google/genai';

export interface PqcStandard {
  title: string;
  description: string;
  relevance: string;
  learnMore: ReactNode;
}

export interface LegalPrecedent {
  precedent: string;
  precedentDetail: string;
  authority: string;
  authorityDetail: string;
}

export interface GanttTask {
  name: string;
  start: Date;
  end: Date;
  status: 'done' | 'active' | 'future';
}

export interface NeurogeneticGene {
  cluster: string;
  variants: string;
  consequence: string;
  impact: string;
  crosswalk: string;
  references: string;
}

export interface PrsStep {
  step: number;
  method: string;
  protocol: string;
  utility: string;
}

export interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface ChatSession {
  chat: Chat | null;
  history: ChatMessage[];
}
