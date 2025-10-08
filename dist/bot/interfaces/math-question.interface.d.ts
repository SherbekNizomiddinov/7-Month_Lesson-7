export interface MathQuestion {
    id: number;
    question: string;
    correctAnswer: number;
    userAnswer?: number;
    isCorrect?: boolean;
}
export interface QuizSession {
    questions: MathQuestion[];
    currentQuestionIndex: number;
    correctAnswers: number;
    totalQuestions: number;
    isCompleted: boolean;
}
