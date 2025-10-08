import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class AppService {
  getWelcomeMessage(): string {
    return `🎯 Matematik Botga Xush Kelibsiz!

Endpointlar:
• GET  /              - Xush kelibsiz xabari
• GET  /health        - Tizim holati
• GET  /instructions  - Foydalanish ko'rsatmasi
• POST /calculate     - Matematik ifodani hisoblash
• GET  /quick-math/:operation/:num1/:num2 - Tez hisoblash

Bot uchun endpointlar:
• POST /bot/start/:userId     - Yangi test boshlash
• GET  /bot/question/:userId  - Joriy savolni olish
• POST /bot/answer/:userId    - Javob berish
• GET  /bot/results/:userId   - Natijalarni ko'rish
• DELETE /bot/session/:userId - Sessionni tugatish`;
  }

  getHealthStatus(): object {
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
      service: 'Math Bot API',
      version: '1.0.0'
    };
  }

  getInstructions(): object {
    return {
      title: 'Matematik Bot Foydalanish Ko\'rsatmasi',
      steps: [
        {
          step: 1,
          action: 'Testni boshlash',
          endpoint: 'POST /bot/start/:userId',
          body: '{ "questionCount": 10 }',
          description: 'Yangi matematik test boshlash'
        },
        {
          step: 2,
          action: 'Savol olish',
          endpoint: 'GET /bot/question/:userId',
          description: 'Joriy savolni olish'
        },
        {
          step: 3,
          action: 'Javob berish',
          endpoint: 'POST /bot/answer/:userId',
          body: '{ "answer": 42 }',
          description: 'Savolga javob berish'
        },
        {
          step: 4,
          action: 'Natijalarni ko\'rish',
          endpoint: 'GET /bot/results/:userId',
          description: 'Test natijalarini ko\'rish'
        }
      ],
      examples: [
        {
          description: '10 ta savol bilan test boshlash',
          command: 'curl -X POST http://localhost:3000/bot/start/user123 -H "Content-Type: application/json" -d \'{"questionCount": 10}\''
        },
        {
          description: 'Savolga javob berish',
          command: 'curl -X POST http://localhost:3000/bot/answer/user123 -H "Content-Type: application/json" -d \'{"answer": 15}\''
        }
      ]
    };
  }

  calculateExpression(expression: string): object {
    if (!expression) {
      throw new BadRequestException('Expression is required');
    }

    try {
      // Xavfsiz hisoblash
      const sanitizedExpression = expression.replace(/[^0-9+\-*/().]/g, '');
      
      // Oddiy ifodalarni tekshirish
      if (!/^[0-9+\-*/().\s]+$/.test(sanitizedExpression)) {
        throw new Error('Invalid characters in expression');
      }

      const result = eval(sanitizedExpression);
      
      return {
        expression: sanitizedExpression,
        result: result,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      throw new BadRequestException(`Invalid mathematical expression: ${expression}`);
    }
  }

  quickMath(operation: string, num1: number, num2: number): object {
    if (isNaN(num1) || isNaN(num2)) {
      throw new BadRequestException('Both numbers must be valid integers');
    }

    let result: number;
    let operationSymbol: string;

    switch (operation.toLowerCase()) {
      case 'add':
      case 'plus':
      case '+':
        result = num1 + num2;
        operationSymbol = '+';
        break;
      
      case 'subtract':
      case 'minus':
      case '-':
        result = num1 - num2;
        operationSymbol = '-';
        break;
      
      case 'multiply':
      case 'times':
      case '*':
        result = num1 * num2;
        operationSymbol = '*';
        break;
      
      case 'divide':
      case '/':
        if (num2 === 0) {
          throw new BadRequestException('Division by zero is not allowed');
        }
        result = num1 / num2;
        operationSymbol = '/';
        break;
      
      default:
        throw new BadRequestException(`Unsupported operation: ${operation}. Supported: add, subtract, multiply, divide`);
    }

    return {
      operation: operationSymbol,
      num1: num1,
      num2: num2,
      result: result,
      expression: `${num1} ${operationSymbol} ${num2} = ${result}`,
      timestamp: new Date().toISOString()
    };
  }

  // Qo'shimcha: Matematik funksiyalar
  generateRandomMathProblem(): object {
    const operations = ['+', '-', '*'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;

    let answer: number;
    switch (operation) {
      case '+': answer = num1 + num2; break;
      case '-': answer = num1 - num2; break;
      case '*': answer = num1 * num2; break;
      default: answer = num1 + num2;
    }

    return {
      problem: `${num1} ${operation} ${num2}`,
      answer: answer,
      hint: `Use the ${operation} operation`
    };
  }
}