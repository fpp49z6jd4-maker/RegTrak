// @polaris/generated — edit with caution
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let controller: AppController;

  beforeEach(() => {
    controller = new AppController(new AppService());
  });

  it('should return a welcome message', () => {
    expect(controller.getData()).toEqual({ message: 'Welcome to Polaris API' });
  });
});
