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
exports.BotController = void 0;
const common_1 = require("@nestjs/common");
const bot_service_1 = require("./bot.service");
let BotController = class BotController {
    constructor(botService) {
        this.botService = botService;
    }
    async startQuiz(userId, body) {
        const questionCount = body.questionCount || 10;
        if (await this.botService.hasActiveSession(userId)) {
            return {
                success: false,
                message: 'Sizda aktiv savollar mavjud. Avval ularni tugating.'
            };
        }
        const questions = await this.botService.startNewSession(userId, questionCount);
        return {
            success: true,
            message: `${questionCount} ta matematik savol boshlandi!`,
            firstQuestion: questions[0],
            totalQuestions: questionCount,
        };
    }
    async getCurrentQuestion(userId) {
        const question = await this.botService.getCurrentQuestion(userId);
        if (!question) {
            return {
                success: false,
                message: 'Aktiv savol topilmadi. Yangi savollar boshlang.'
            };
        }
        return {
            success: true,
            question: `${question.question} = ?`,
            questionId: question.id,
        };
    }
    async submitAnswer(userId, body) {
        try {
            const result = await this.botService.submitAnswer(userId, body.answer);
            const response = {
                success: true,
                isCorrect: result.isCorrect,
                progress: result.progress,
            };
            if (result.isCompleted) {
                const finalResults = await this.botService.getResults(userId);
                response.message = 'Barcha savollar tugadi!';
                response.results = finalResults;
            }
            else if (result.nextQuestion) {
                response.nextQuestion = `${result.nextQuestion.question} = ?`;
                response.nextQuestionId = result.nextQuestion.id;
            }
            return response;
        }
        catch (error) {
            return {
                success: false,
                message: error.message,
            };
        }
    }
    async getResults(userId) {
        const results = await this.botService.getResults(userId);
        if (!results) {
            return {
                success: false,
                message: 'Natijalar topilmadi yoki test hali tugamagan.',
            };
        }
        return {
            success: true,
            results,
        };
    }
    async getUserHistory(userId) {
        const history = await this.botService.getUserHistory(userId);
        return {
            success: true,
            history: history.map(session => ({
                completedAt: session.completedAt,
                correctAnswers: session.correctAnswers,
                totalQuestions: session.totalQuestions,
                percentage: Math.round((session.correctAnswers / session.totalQuestions) * 100)
            }))
        };
    }
    async endSession(userId) {
        await this.botService.endSession(userId);
        return {
            success: true,
            message: 'Session tugatildi.',
        };
    }
};
exports.BotController = BotController;
__decorate([
    (0, common_1.Post)('start/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], BotController.prototype, "startQuiz", null);
__decorate([
    (0, common_1.Get)('question/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BotController.prototype, "getCurrentQuestion", null);
__decorate([
    (0, common_1.Post)('answer/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], BotController.prototype, "submitAnswer", null);
__decorate([
    (0, common_1.Get)('results/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BotController.prototype, "getResults", null);
__decorate([
    (0, common_1.Get)('history/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BotController.prototype, "getUserHistory", null);
__decorate([
    (0, common_1.Delete)('session/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BotController.prototype, "endSession", null);
exports.BotController = BotController = __decorate([
    (0, common_1.Controller)('bot'),
    __metadata("design:paramtypes", [bot_service_1.BotService])
], BotController);
//# sourceMappingURL=bot.controller.js.map