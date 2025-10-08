import { Document, Schema as MongooseSchema } from 'mongoose';
export type QuizSessionDocument = QuizSession & Document;
export declare class QuizSession {
    userId: string;
    questions: Array<{
        question: string;
        correctAnswer: number;
        userAnswer?: number;
        isCorrect?: boolean;
    }>;
    currentQuestionIndex: number;
    correctAnswers: number;
    totalQuestions: number;
    isCompleted: boolean;
    completedAt: Date;
}
export declare const QuizSessionSchema: MongooseSchema<QuizSession, import("mongoose").Model<QuizSession, any, any, any, Document<unknown, any, QuizSession, any, {}> & QuizSession & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, QuizSession, Document<unknown, {}, import("mongoose").FlatRecord<QuizSession>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<QuizSession> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
