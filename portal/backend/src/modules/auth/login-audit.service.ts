import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

export interface LoginAuditEntry {
  at: string;
  mode: 'password' | 'mtls' | 'oidc';
  ok: boolean;
  /** `OK` or the failure code (AUTH_INVALID, ...). */
  result: string;
  /** Institution id that was tried (upper-case); never the secret. */
  institutionId: string;
  ip: string;
  userAgent: string;
}

const MEMORY_LIMIT = 500;

/**
 * Sign-in register: append-only JSON Lines + in-memory tail.
 * Security register only, not a source of truth for tokenization state.
 */
@Injectable()
export class LoginAuditService {
  private readonly entries: LoginAuditEntry[] = [];
  private readonly file =
    process.env.AST_LOGIN_AUDIT_FILE?.trim() || path.resolve(process.cwd(), 'data/login-audit.jsonl');

  record(e: Omit<LoginAuditEntry, 'at'>): void {
    const entry: LoginAuditEntry = {
      at: new Date().toISOString(),
      ...e,
      institutionId: String(e.institutionId ?? '').trim().toUpperCase().slice(0, 64),
      userAgent: String(e.userAgent ?? '').slice(0, 200),
      ip: String(e.ip ?? '').slice(0, 64),
    };
    this.entries.push(entry);
    if (this.entries.length > MEMORY_LIMIT) this.entries.splice(0, this.entries.length - MEMORY_LIMIT);
    try {
      fs.mkdirSync(path.dirname(this.file), { recursive: true });
      fs.appendFileSync(this.file, JSON.stringify(entry) + '\n');
    } catch {
      /* the register must never break sign-in */
    }
  }

  /** Newest first, for one institution only. */
  listFor(institutionId: string, limit = 50): LoginAuditEntry[] {
    const id = institutionId.toUpperCase();
    return this.entries
      .filter((x) => x.institutionId === id)
      .slice(-limit)
      .reverse();
  }
}

export function clientIp(req: {
  ip?: string;
  headers: Record<string, string | string[] | undefined>;
}): string {
  const fwd = req.headers['x-forwarded-for'];
  return (Array.isArray(fwd) ? fwd[0] : fwd)?.split(',')[0]?.trim() || req.ip || 'unknown';
}
