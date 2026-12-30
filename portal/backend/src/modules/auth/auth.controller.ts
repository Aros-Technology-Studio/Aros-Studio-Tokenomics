import {
  Body,
  Controller,
  Get,
  Headers,
  HttpException,
  Inject,
  Post,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginAuditService, clientIp } from './login-audit.service';

type Rq = { ip?: string; headers: Record<string, string | string[] | undefined> };
const ua = (r: Rq) => String(r.headers['user-agent'] ?? '');

@Controller('v1/auth')
export class AuthController {
  // Explicit @Inject: tsx does not emit design:paramtypes for Nest DI
  constructor(
    @Inject(AuthService) private readonly auth: AuthService,
    @Inject(LoginAuditService) private readonly audit: LoginAuditService,
  ) {}

  @Get('institutions')
  institutions() {
    return { institutions: this.auth.listInstitutionsPublic() };
  }

  @Post('login')
  login(@Body() body: { institutionId?: string; token?: string }, @Req() req: Rq) {
    const r = this.auth.login(body.institutionId, body.token);
    this.audit.record({
      mode: 'password',
      ok: r.ok,
      result: r.ok ? 'OK' : r.code,
      institutionId: r.ok ? r.session.institutionId : String(body.institutionId ?? ''),
      ip: clientIp(req),
      userAgent: ua(req),
    });
    if (!r.ok) {
      throw new HttpException({ code: r.code, message: r.message }, 401);
    }
    return {
      sessionId: r.session.sessionId,
      institutionId: r.session.institutionId,
      displayName: r.session.displayName,
      expiresAt: r.session.expiresAt,
      mode: 'password',
    };
  }

  /** D6 — client cert identity from trusted reverse proxy headers. */
  @Post('login/mtls')
  loginMtls(@Headers() headers: Record<string, string | string[] | undefined>, @Req() req: Rq) {
    const r = this.auth.loginMtls(headers);
    this.audit.record({
      mode: 'mtls',
      ok: r.ok,
      result: r.ok ? 'OK' : r.code,
      institutionId: r.ok ? r.session.institutionId : '',
      ip: clientIp(req),
      userAgent: ua(req),
    });
    if (!r.ok) {
      throw new HttpException({ code: r.code, message: r.message }, 401);
    }
    return {
      sessionId: r.session.sessionId,
      institutionId: r.session.institutionId,
      displayName: r.session.displayName,
      expiresAt: r.session.expiresAt,
      mode: 'mtls',
      subject: r.subject,
    };
  }

  /** D6 — OIDC pilot (HS256 bearer). Production: JWKS residual. */
  @Post('login/oidc')
  loginOidc(@Headers('authorization') authorization: string | undefined, @Req() req: Rq) {
    const r = this.auth.loginOidc(authorization);
    this.audit.record({
      mode: 'oidc',
      ok: r.ok,
      result: r.ok ? 'OK' : r.code,
      institutionId: r.ok ? r.session.institutionId : '',
      ip: clientIp(req),
      userAgent: ua(req),
    });
    if (!r.ok) {
      throw new HttpException({ code: r.code, message: r.message }, 401);
    }
    return {
      sessionId: r.session.sessionId,
      institutionId: r.session.institutionId,
      displayName: r.session.displayName,
      expiresAt: r.session.expiresAt,
      mode: 'oidc',
    };
  }

  @Get('me')
  me(@Headers('x-session-id') sessionId: string | undefined) {
    const s = this.auth.resolve(sessionId);
    if (!s) {
      throw new HttpException(
        { code: 'AUTH_SESSION', message: 'not authenticated' },
        401,
      );
    }
    return {
      institutionId: s.institutionId,
      displayName: s.displayName,
      expiresAt: s.expiresAt,
      sessionId: s.sessionId,
      product: 'Aros Studio Tokenomics (AST) Institutional Portal',
      capabilities: {
        primaryTokenization: true,
        documentHash: true,
        coreHandOff: true,
        mintOnEdge: false,
      },
    };
  }

  /** Sign-in register for the signed-in institution only (newest first). */
  @Get('logins')
  logins(@Headers('x-session-id') sessionId: string | undefined) {
    const s = this.auth.resolve(sessionId);
    if (!s) {
      throw new HttpException({ code: 'AUTH_SESSION', message: 'not authenticated' }, 401);
    }
    return { logins: this.audit.listFor(s.institutionId, 50) };
  }

  @Post('logout')
  logout(@Headers('x-session-id') sessionId: string | undefined) {
    this.auth.logout(sessionId);
    return { ok: true };
  }
}
