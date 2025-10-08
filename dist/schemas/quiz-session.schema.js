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
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuizSessionSchema = exports.QuizSession = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let QuizSession = class QuizSession {
};
exports.QuizSession = QuizSession;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], QuizSession.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)([{
            question: { type: String, required: true },
            correctAnswer: { type: Number, required: true },
            userAnswer: { type: Number },
            isCorrect: { type: Boolean }
        }]),
    __metadata("design:type", Array)
], QuizSession.prototype, "questions", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], QuizSession.prototype, "currentQuestionIndex", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], QuizSession.prototype, "correctAnswers", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], QuizSession.prototype, "totalQuestions", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], QuizSession.prototype, "isCompleted", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], QuizSession.prototype, "completedAt", void 0);
exports.QuizSession = QuizSession = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], QuizSession);
exports.QuizSessionSchema = mongoose_1.SchemaFactory.createForClass(QuizSession);
//# sourceMappingURL=quiz-session.schema.js.map