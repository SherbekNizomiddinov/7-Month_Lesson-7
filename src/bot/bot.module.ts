import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BotController } from './bot.controller';
import { BotService } from './bot.service';
import { QuizSession, QuizSessionSchema } from '../schemas/quiz-session.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: QuizSession.name, schema: QuizSessionSchema }
    ])
  ],
  controllers: [BotController],
  providers: [BotService],
})
export class BotModule {}