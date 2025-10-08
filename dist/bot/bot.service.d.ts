import { Model } from 'mongoose';
import { QuizSessionDocument } from '../schemas/quiz-session.schema';
import { MathQuestion } from './interfaces/math-question.interface';
export declare class BotService {
    private quizSessionModel;
    constructor(quizSessionModel: Model<QuizSessionDocument>);
    startNewSession(userId: string, questionCount?: number): Promise<MathQuestion[]>;
    getCurrentQuestion(userId: string): Promise<MathQuestion | null>;
    submitAnswer(userId: string, answer: number): Promise<{
        isCorrect: boolean;
        nextQuestion?: MathQuestion;
        isCompleted: boolean;
        progress: string;
    }>;
    getResults(userId: string): Promise<{
        correctAnswers: number;
        totalQuestions: number;
        percentage: number;
        questions: MathQuestion[];
        completedAt: Date;
    } | null>;
    hasActiveSession(userId: string): Promise<boolean>;
    endSession(userId: string): Promise<void>;
    getUserHistory(userId: string): Promise<QuizSessionDocument[]>;
}
