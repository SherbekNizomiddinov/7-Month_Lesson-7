import { Controller, Post, Get, Body, Param, Delete } from '@nestjs/common';
import { BotService } from './bot.service';

@Controller('bot')
export class BotController {
  constructor(private readonly botService: BotService) {}

  @Post('start/:userId')
  async startQuiz(@Param('userId') userId: string, @Body() body: { questionCount?: number }) {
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

  @Get('question/:userId')
  async getCurrentQuestion(@Param('userId') userId: string) {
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

  @Post('answer/:userId')
  async submitAnswer(@Param('userId') userId: string, @Body() body: { answer: number }) {
    try {
      const result = await this.botService.submitAnswer(userId, body.answer);
      
      const response: any = {
        success: true,
        isCorrect: result.isCorrect,
        progress: result.progress,
      };

      if (result.isCompleted) {
        const finalResults = await this.botService.getResults(userId);
        response.message = 'Barcha savollar tugadi!';
        response.results = finalResults;
      } else if (result.nextQuestion) {
        response.nextQuestion = `${result.nextQuestion.question} = ?`;
        response.nextQuestionId = result.nextQuestion.id;
      }

      return response;
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  @Get('results/:userId')
  async getResults(@Param('userId') userId: string) {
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

  @Get('history/:userId')
  async getUserHistory(@Param('userId') userId: string) {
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

  @Delete('session/:userId')
  async endSession(@Param('userId') userId: string) {
    await this.botService.endSession(userId);
    return {
      success: true,
      message: 'Session tugatildi.',
    };
  }
}