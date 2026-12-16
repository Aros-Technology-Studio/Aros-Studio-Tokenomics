import { CanActivate, ExecutionContext, HttpException, Injectable } from '@nestjs/common';

/**
 * Per-IP limiter for the public journal: generous for browsing, refuses abusive polling.
 * In-memory, fixed one-minute window.
 */
@Injectable()
export class PublicRateLimitGuard implements CanActivate {
  private static readonly LIMIT = Number(process.env.PORTAL_PUBLIC_RATE_LIMIT_PER_MIN ?? 240);
  private readonly hits = new Map<string, { n: number; resetAt: number }>();

  canActivate(ctx: ExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest<{ ip?: string; headers: Record<string, string | string[] | undefined> }>();
    const fwd = req.headers['x-forwarded-for'];
    const ip = (Array.isArray(fwd) ? fwd[0] : fwd)?.split(',')[0]?.trim() || req.ip || 'unknown';
    const now = Date.now();
    if (this.hits.size > 5000) {
      for (const [k, v] of this.hits) if (v.resetAt <= now) this.hits.delete(k);
    }
    const cur = this.hits.get(ip);
    if (!cur || cur.resetAt <= now) {
      this.hits.set(ip, { n: 1, resetAt: now + 60_000 });
      return true;
    }
    cur.n += 1;
    if (cur.n > PublicRateLimitGuard.LIMIT) {
      throw new HttpException(
        { code: 'RATE_LIMITED', message: 'Too many requests, retry shortly', retryAfterSeconds: Math.ceil((cur.resetAt - now) / 1000) },
        429,
      );
    }
    return true;
  }
}
