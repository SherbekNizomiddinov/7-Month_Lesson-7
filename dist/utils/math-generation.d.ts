export declare class MathGenerator {
    static generateQuestion(): {
        question: string;
        answer: number;
    };
    static generateQuestions(count?: number): Array<{
        question: string;
        answer: number;
    }>;
}
