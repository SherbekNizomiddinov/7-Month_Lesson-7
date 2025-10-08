"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BotService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const quiz_session_schema_1 = require("../schemas/quiz-session.schema");
const math_generation_1 = require("../utils/math-generation");
let BotService = class BotService {
    constructor(quizSessionModel) {
        this.quizSessionModel = quizSessionModel;
    }
    async startNewSession(userId, questionCount = 10) {
        await this.quizSessionModel.deleteOne({ userId, isCompleted: false });
        const generatedQuestions = math_generation_1.MathGenerator.generateQuestions(questionCount);
        const questions = generatedQuestions.map((q, index) => ({
            id: index + 1,
            question: q.question,
            correctAnswer: q.answer,
        }));
        const session = new this.quizSessionModel({
            userId,
            questions,
            currentQuestionIndex: 0,
            correctAnswers: 0,
            totalQuestions: questionCount,
            isCompleted: false,
        });
        await session.save();
        return questions;
    }
    async getCurrentQuestion(userId) {
        const session = await this.quizSessionModel.findOne({
            userId,
            isCompleted: false
        });
        if (!session) {
            return null;
        }
        return session.questions[session.currentQuestionIndex];
    }
    async submitAnswer(userId, answer) {
        const session = await this.quizSessionModel.findOne({
            userId,
            isCompleted: false
        });
        if (!session) {
            throw new Error('Session not found or completed');
        }
        const currentQuestion = session.questions[session.currentQuestionIndex];
        const isCorrect = answer === currentQuestion.correctAnswer;
        session.questions[session.currentQuestionIndex].userAnswer = answer;
        session.questions[session.currentQuestionIndex].isCorrect = isCorrect;
        if (isCorrect) {
            session.correctAnswers++;
        }
        session.currentQuestionIndex++;
        const isCompleted = session.currentQuestionIndex >= session.totalQuestions;
        if (isCompleted) {
            session.isCompleted = true;
            session.completedAt = new Date();
        }
        await session.save();
        let nextQuestion;
        if (!isCompleted) {
            nextQuestion = session.questions[session.currentQuestionIndex];
        }
        const progress = `${session.currentQuestionIndex}/${session.totalQuestions}`;
        return {
            isCorrect,
            nextQuestion,
            isCompleted,
            progress,
        };
    }
    async getResults(userId) {
        const session = await this.quizSessionModel.findOne({
            userId,
            isCompleted: true
        }).sort({ completedAt: -1 });
        if (!session) {
            return null;
        }
        const percentage = (session.correctAnswers / session.totalQuestions) * 100;
        return {
            correctAnswers: session.correctAnswers,
            totalQuestions: session.totalQuestions,
            percentage: Math.round(percentage),
            questions: session.questions,
            completedAt: session.completedAt,
        };
    }
    async hasActiveSession(userId) {
        const session = await this.quizSessionModel.findOne({
            userId,
            isCompleted: false
        });
        return !!session;
    }
    async endSession(userId) {
        await this.quizSessionModel.deleteOne({ userId, isCompleted: false });
    }
    async getUserHistory(userId) {
        return this.quizSessionModel.find({ userId }).sort({ completedAt: -1 });
    }
};
exports.BotService = BotService;
exports.BotService = BotService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(quiz_session_schema_1.QuizSession.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], BotService);
//# sourceMappingURL=bot.service.js.map