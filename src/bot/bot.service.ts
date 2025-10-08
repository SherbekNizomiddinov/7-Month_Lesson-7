import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { QuizSession, QuizSessionDocument } from '../schemas/quiz-session.schema';
import { MathGenerator } from '../utils/math-generation';
import { MathQuestion } from './interfaces/math-question.interface';

@Injectable()
export class BotService {
  constructor(
    @InjectModel(QuizSession.name) private quizSessionModel: Model<QuizSessionDocument>,
  ) {}

  async startNewSession(userId: string, questionCount: number = 10): Promise<MathQuestion[]> {
    // Oldingi sessionni o'chirish
    await this.quizSessionModel.deleteOne({ userId, isCompleted: false });

    const generatedQuestions = MathGenerator.generateQuestions(questionCount);
    
    const questions: MathQuestion[] = generatedQuestions.map((q, index) => ({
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

  async getCurrentQuestion(userId: string): Promise<MathQuestion | null> {
    const session = await this.quizSessionModel.findOne({ 
      userId, 
      isCompleted: false 
    });

    if (!session || session.currentQuestionIndex >= session.questions.length) {
      return null;
    }

    const currentQuestion = session.questions[session.currentQuestionIndex];
    return {
      id: session.currentQuestionIndex + 1,
      question: currentQuestion.question,
      correctAnswer: currentQuestion.correctAnswer,
    };
  }

  async submitAnswer(userId: string, answer: number): Promise<{ 
    isCorrect: boolean; 
    nextQuestion?: MathQuestion;
    isCompleted: boolean;
    progress: string;
  }> {
    const session = await this.quizSessionModel.findOne({ 
      userId, 
      isCompleted: false 
    });

    if (!session) {
      throw new Error('Session not found or completed');
    }

    if (session.currentQuestionIndex >= session.questions.length) {
      throw new Error('No more questions available');
    }

    const currentQuestion = session.questions[session.currentQuestionIndex];
    const isCorrect = answer === currentQuestion.correctAnswer;

    // Javobni saqlash - yangi object yaratib saqlaymiz
    session.questions[session.currentQuestionIndex] = {
      ...currentQuestion,
      userAnswer: answer,
      isCorrect: isCorrect,
    };

    if (isCorrect) {
      session.correctAnswers++;
    }

    // Keyingi savolga o'tish
    session.currentQuestionIndex++;

    const isCompleted = session.currentQuestionIndex >= session.totalQuestions;
    
    if (isCompleted) {
      session.isCompleted = true;
      session.completedAt = new Date();
    }

    await session.save();

    let nextQuestion: MathQuestion | undefined;
    if (!isCompleted && session.currentQuestionIndex < session.questions.length) {
      const nextQ = session.questions[session.currentQuestionIndex];
      nextQuestion = {
        id: session.currentQuestionIndex + 1,
        question: nextQ.question,
        correctAnswer: nextQ.correctAnswer,
      };
    }

    const progress = `${session.currentQuestionIndex}/${session.totalQuestions}`;

    return {
      isCorrect,
      nextQuestion,
      isCompleted,
      progress,
    };
  }

  async getResults(userId: string): Promise<{ 
    correctAnswers: number; 
    totalQuestions: number; 
    percentage: number;
    questions: MathQuestion[];
    completedAt: Date;
  } | null> {
    const session = await this.quizSessionModel.findOne({ 
      userId, 
      isCompleted: true 
    }).sort({ completedAt: -1 });

    if (!session) {
      return null;
    }

    const percentage = (session.correctAnswers / session.totalQuestions) * 100;

    // Questions arrayini to'g'ri formatda qaytarish
    const formattedQuestions: MathQuestion[] = session.questions.map((q, index) => ({
      id: index + 1,
      question: q.question,
      correctAnswer: q.correctAnswer,
      userAnswer: q.userAnswer,
      isCorrect: q.isCorrect,
    }));

    return {
      correctAnswers: session.correctAnswers,
      totalQuestions: session.totalQuestions,
      percentage: Math.round(percentage),
      questions: formattedQuestions,
      completedAt: session.completedAt,
    };
  }

  async hasActiveSession(userId: string): Promise<boolean> {
    const session = await this.quizSessionModel.findOne({ 
      userId, 
      isCompleted: false 
    });
    return !!session;
  }

  async endSession(userId: string): Promise<void> {
    await this.quizSessionModel.deleteOne({ userId, isCompleted: false });
  }

  async getUserHistory(userId: string): Promise<any[]> {
    const sessions = await this.quizSessionModel.find({ userId, isCompleted: true }).sort({ completedAt: -1 });
    
    return sessions.map(session => ({
      id: session._id,
      completedAt: session.completedAt,
      correctAnswers: session.correctAnswers,
      totalQuestions: session.totalQuestions,
      percentage: Math.round((session.correctAnswers / session.totalQuestions) * 100),
      questions: session.questions.map((q, index) => ({
        id: index + 1,
        question: q.question,
        correctAnswer: q.correctAnswer,
        userAnswer: q.userAnswer,
        isCorrect: q.isCorrect,
      }))
    }));
  }

  // Qo'shimcha metod: Sessionni qayta boshlash
  async restartSession(userId: string, questionCount: number = 10): Promise<MathQuestion[]> {
    await this.endSession(userId);
    return this.startNewSession(userId, questionCount);
  }

  // Qo'shimcha metod: Barcha sessionlarni o'chirish
  async clearUserHistory(userId: string): Promise<void> {
    await this.quizSessionModel.deleteMany({ userId });
  }
}