// @polaris/generated — edit with caution
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getData(): { message: string } {
    return { message: 'Welcome to Polaris API' };
  }
}
