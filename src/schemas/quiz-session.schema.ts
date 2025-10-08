import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type QuizSessionDocument = QuizSession & Document;

@Schema({ timestamps: true })
export class QuizSession {
  @Prop({ required: true })
  userId: string;

  @Prop([{
    question: { type: String, required: true },
    correctAnswer: { type: Number, required: true },
    userAnswer: { type: Number },
    isCorrect: { type: Boolean }
  }])
  questions: Array<{
    question: string;
    correctAnswer: number;
    userAnswer?: number;
    isCorrect?: boolean;
  }>;

  @Prop({ default: 0 })
  currentQuestionIndex: number;

  @Prop({ default: 0 })
  correctAnswers: number;

  @Prop({ required: true })
  totalQuestions: number;

  @Prop({ default: false })
  isCompleted: boolean;

  @Prop()
  completedAt: Date;
}

export const QuizSessionSchema = SchemaFactory.createForClass(QuizSession);