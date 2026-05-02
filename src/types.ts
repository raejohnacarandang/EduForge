/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Screen = 'LOGIN' | 'HOME' | 'LEARN' | 'LEARN_DETAIL' | 'LEARN_QUIZ' | 'PROJECTS' | 'PROJECT_CREATE' | 'PROJECT_DETAIL' | 'PROJECT_SUBMIT' | 'PORTFOLIO' | 'AI_CHAT' | 'PROFILE';

export interface Subject {
  id: string;
  title: string;
  icon: string;
  color: string;
  progress: number;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  subjectId: string;
}

export interface Project {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  steps: string[];
  completed?: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export interface UserStats {
  xp: number;
  lessonsCompleted: number;
  projectsCompleted: number;
  streak: number;
}
