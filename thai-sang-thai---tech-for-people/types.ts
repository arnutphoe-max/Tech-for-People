
export enum View {
  HOME = 'home',
  DEBT_HUB = 'debt-hub',
  SKILL_HUB = 'skill-hub'
}

export interface DebtItem {
  id: string;
  type: string;
  amount: number;
  interestRate: number;
  source: 'formal' | 'informal';
}

export interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  icon: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
