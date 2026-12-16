import { Global, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { LoginAuditService } from './login-audit.service';

@Global()
@Module({
  controllers: [AuthController],
  providers: [AuthService, LoginAuditService],
  exports: [AuthService, LoginAuditService],
})
export class AuthModule {}
