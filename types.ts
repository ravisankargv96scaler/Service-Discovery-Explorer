export enum TabId {
  PROBLEM = 'problem',
  REGISTRY = 'registry',
  CLIENT_SIDE = 'client-side',
  SERVER_SIDE = 'server-side',
  HEALTH = 'health',
  QUIZ = 'quiz',
}

export interface ServiceInstance {
  id: string;
  name: string;
  ip: string;
  port: number;
  status: 'UP' | 'DOWN' | 'STARTING';
  lastHeartbeat?: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
