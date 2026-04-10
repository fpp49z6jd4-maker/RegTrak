// @polaris/generated — edit with caution
import { Global, Module } from '@nestjs/common';

import { PolarisLogger } from './polaris-logger.service';

@Global()
@Module({
  providers: [PolarisLogger],
  exports: [PolarisLogger],
})
export class PolarisLoggerModule {}
