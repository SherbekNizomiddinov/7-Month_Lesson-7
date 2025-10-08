import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getWelcome(): string;
    getHealth(): object;
    getInstructions(): object;
    calculate(calculation: {
        expression: string;
    }): object;
    quickMath(operation: string, num1: string, num2: string): object;
}
