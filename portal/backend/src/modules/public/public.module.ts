import { Module } from '@nestjs/common';
import { PublicController } from './public.controller';
import { NodechainPublicController } from './nodechain-public.controller';
import { NodechainPublicService } from './nodechain-public.service';
import { PublicRateLimitGuard } from './public-rate-limit.guard';
import { ProcessesModule } from '../processes/processes.module';

@Module({
  imports: [ProcessesModule],
  controllers: [PublicController, NodechainPublicController],
  providers: [NodechainPublicService, PublicRateLimitGuard],
})
export class PublicModule {}
