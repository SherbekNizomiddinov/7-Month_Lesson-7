import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getWelcome(): string {
    return this.appService.getWelcomeMessage();
  }

  @Get('health')
  getHealth(): object {
    return this.appService.getHealthStatus();
  }

  @Get('instructions')
  getInstructions(): object {
    return this.appService.getInstructions();
  }

  @Post('calculate')
  calculate(@Body() calculation: { expression: string }): object {
    return this.appService.calculateExpression(calculation.expression);
  }

  @Get('quick-math/:operation/:num1/:num2')
  quickMath(
    @Param('operation') operation: string,
    @Param('num1') num1: string,
    @Param('num2') num2: string,
  ): object {
    return this.appService.quickMath(operation, parseInt(num1), parseInt(num2));
  }
}