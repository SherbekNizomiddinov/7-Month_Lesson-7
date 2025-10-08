import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { QuizSession, QuizSessionSchema } from '../schemas/quiz-session.schema';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/mathbot'),
    MongooseModule.forFeature([
      { name: QuizSession.name, schema: QuizSessionSchema }
    ])
  ],
  exports: [MongooseModule]
})
export class DatabaseModule {}