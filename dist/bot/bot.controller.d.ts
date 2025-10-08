import { BotService } from './bot.service';
export declare class BotController {
    private readonly botService;
    constructor(botService: BotService);
    startQuiz(userId: string, body: {
        questionCount?: number;
    }): Promise<{
        success: boolean;
        message: string;
        firstQuestion?: undefined;
        totalQuestions?: undefined;
    } | {
        success: boolean;
        message: string;
        firstQuestion: import("./interfaces/math-question.interface").MathQuestion;
        totalQuestions: number;
    }>;
    getCurrentQuestion(userId: string): Promise<{
        success: boolean;
        message: string;
        question?: undefined;
        questionId?: undefined;
    } | {
        success: boolean;
        question: string;
        questionId: number;
        message?: undefined;
    }>;
    submitAnswer(userId: string, body: {
        answer: number;
    }): Promise<any>;
    getResults(userId: string): Promise<{
        success: boolean;
        message: string;
        results?: undefined;
    } | {
        success: boolean;
        results: {
            correctAnswers: number;
            totalQuestions: number;
            percentage: number;
            questions: import("./interfaces/math-question.interface").MathQuestion[];
            completedAt: Date;
        };
        message?: undefined;
    }>;
    getUserHistory(userId: string): Promise<{
        success: boolean;
        history: {
            completedAt: Date;
            correctAnswers: number;
            totalQuestions: number;
            percentage: number;
        }[];
    }>;
    endSession(userId: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
