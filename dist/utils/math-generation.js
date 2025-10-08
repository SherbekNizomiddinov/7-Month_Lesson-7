"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MathGenerator = void 0;
class MathGenerator {
    static generateQuestion() {
        const operations = ['+', '-', '*'];
        const operation = operations[Math.floor(Math.random() * operations.length)];
        let num1, num2, question, answer;
        switch (operation) {
            case '+':
                num1 = Math.floor(Math.random() * 50) + 1;
                num2 = Math.floor(Math.random() * 50) + 1;
                question = `${num1} + ${num2}`;
                answer = num1 + num2;
                break;
            case '-':
                num1 = Math.floor(Math.random() * 50) + 1;
                num2 = Math.floor(Math.random() * num1) + 1;
                question = `${num1} - ${num2}`;
                answer = num1 - num2;
                break;
            case '*':
                num1 = Math.floor(Math.random() * 12) + 1;
                num2 = Math.floor(Math.random() * 12) + 1;
                question = `${num1} * ${num2}`;
                answer = num1 * num2;
                break;
            default:
                num1 = Math.floor(Math.random() * 10) + 1;
                num2 = Math.floor(Math.random() * 10) + 1;
                question = `${num1} + ${num2}`;
                answer = num1 + num2;
        }
        return { question, answer };
    }
    static generateQuestions(count = 10) {
        const questions = [];
        for (let i = 0; i < count; i++) {
            questions.push(this.generateQuestion());
        }
        return questions;
    }
}
exports.MathGenerator = MathGenerator;
//# sourceMappingURL=math-generation.js.map