import { create } from 'zustand';

export type Language = 'badini' | 'sorani';

export type TabType = 'home' | 'quiz' | 'leaderboard';

export interface PlayerState {
  id: string;
  name: string;
  password: string;
  avatarUrl: string;
  avatarType: string;
  totalScore: number;
  correctAnswers: number;
  totalAnswers: number;
  rank: number;
}

export interface QuestionState {
  id: string;
  text: string;
  textKu: string;
  optionA: string;
  optionAKu: string;
  optionB: string;
  optionBKu: string;
  optionC: string;
  optionCKu: string;
  optionD: string;
  optionDKu: string;
  correctAnswer: string;
  categoryId: string;
}

export interface CategoryState {
  id: string;
  name: string;
  nameKu: string;
  _count?: { questions: number };
}

interface AppState {
  // Language
  language: Language;
  setLanguage: (lang: Language) => void;

  // Active tab
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;

  // Player
  player: PlayerState | null;
  setPlayer: (player: PlayerState | null) => void;

  // Admin
  isAdminAuthenticated: boolean;
  setAdminAuthenticated: (val: boolean) => void;

  // Quiz state
  currentQuestions: QuestionState[];
  setCurrentQuestions: (questions: QuestionState[]) => void;
  currentQuestionIndex: number;
  setCurrentQuestionIndex: (index: number) => void;
  answeredQuestionIds: string[];
  addAnsweredQuestionId: (id: string) => void;
  sessionScore: number;
  setSessionScore: (score: number) => void;
  sessionCorrectCount: number;
  setSessionCorrectCount: (count: number) => void;
  selectedCategoryId: string | null;
  setSelectedCategoryId: (id: string | null) => void;
  sessionId: string | null;
  setSessionId: (id: string | null) => void;
  isAnswerLocked: boolean;
  setAnswerLocked: (locked: boolean) => void;
  lastAnswerResult: 'correct' | 'wrong' | 'timeout' | null;
  setLastAnswerResult: (result: 'correct' | 'wrong' | 'timeout' | null) => void;
  selectedAnswer: string | null;
  setSelectedAnswer: (answer: string | null) => void;

  // Reset quiz
  resetQuiz: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Language
  language: 'badini',
  setLanguage: (lang) => set({ language: lang }),

  // Active tab
  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab }),

  // Player
  player: null,
  setPlayer: (player) => set({ player }),

  // Admin
  isAdminAuthenticated: false,
  setAdminAuthenticated: (val) => set({ isAdminAuthenticated: val }),

  // Quiz state
  currentQuestions: [],
  setCurrentQuestions: (questions) => set({ currentQuestions: questions }),
  currentQuestionIndex: 0,
  setCurrentQuestionIndex: (index) => set({ currentQuestionIndex: index }),
  answeredQuestionIds: [],
  addAnsweredQuestionId: (id) =>
    set((state) => ({ answeredQuestionIds: [...state.answeredQuestionIds, id] })),
  sessionScore: 0,
  setSessionScore: (score) => set({ sessionScore: score }),
  sessionCorrectCount: 0,
  setSessionCorrectCount: (count) => set({ sessionCorrectCount: count }),
  selectedCategoryId: null,
  setSelectedCategoryId: (id) => set({ selectedCategoryId: id }),
  sessionId: null,
  setSessionId: (id) => set({ sessionId: id }),
  isAnswerLocked: false,
  setAnswerLocked: (locked) => set({ isAnswerLocked: locked }),
  lastAnswerResult: null,
  setLastAnswerResult: (result) => set({ lastAnswerResult: result }),
  selectedAnswer: null,
  setSelectedAnswer: (answer) => set({ selectedAnswer: answer }),

  // Reset quiz
  resetQuiz: () =>
    set({
      currentQuestions: [],
      currentQuestionIndex: 0,
      answeredQuestionIds: [],
      sessionScore: 0,
      sessionCorrectCount: 0,
      selectedCategoryId: null,
      sessionId: null,
      isAnswerLocked: false,
      lastAnswerResult: null,
      selectedAnswer: null,
    }),
}));
