import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { LoginAuditService, clientIp } from './login-audit.service';

describe('LoginAuditService', () => {
  it('records attempts, lists per institution newest first, writes JSONL', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'audit-'));
    const file = path.join(dir, 'a.jsonl');
    process.env.AST_LOGIN_AUDIT_FILE = file;
    const svc = new LoginAuditService();
    svc.record({ mode: 'password', ok: false, result: 'AUTH_INVALID', institutionId: 'pilot', ip: '1.1.1.1', userAgent: 'x' });
    svc.record({ mode: 'password', ok: true, result: 'OK', institutionId: 'PILOT', ip: '1.1.1.1', userAgent: 'x' });
    svc.record({ mode: 'password', ok: true, result: 'OK', institutionId: 'OTHER', ip: '2.2.2.2', userAgent: 'x' });
    const mine = svc.listFor('pilot');
    assert.equal(mine.length, 2);
    assert.equal(mine[0].ok, true);
    assert.equal(mine[1].result, 'AUTH_INVALID');
    assert.equal(fs.readFileSync(file, 'utf8').trim().split('\n').length, 3);
    assert.ok(!fs.readFileSync(file, 'utf8').includes('token'));
    delete process.env.AST_LOGIN_AUDIT_FILE;
  });

  it('reloads earlier entries after a restart and rotates the file at the size cap', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'audit-'));
    const file = path.join(dir, 'b.jsonl');
    process.env.AST_LOGIN_AUDIT_FILE = file;
    const first = new LoginAuditService();
    first.record({ mode: 'password', ok: true, result: 'OK', institutionId: 'PILOT', ip: '1.1.1.1', userAgent: 'x' });
    const second = new LoginAuditService(); // simulated restart
    assert.equal(second.listFor('PILOT').length, 1);
    fs.writeFileSync(file, 'x'.repeat(6 * 1024 * 1024));
    second.record({ mode: 'password', ok: false, result: 'AUTH_INVALID', institutionId: 'PILOT', ip: '1.1.1.1', userAgent: 'x' });
    assert.ok(fs.existsSync(file + '.1'));
    assert.ok(fs.statSync(file).size < 1024);
    delete process.env.AST_LOGIN_AUDIT_FILE;
  });

  it('takes the first X-Forwarded-For hop', () => {
    assert.equal(clientIp({ headers: { 'x-forwarded-for': '9.9.9.9, 10.0.0.1' }, ip: '127.0.0.1' }), '9.9.9.9');
    assert.equal(clientIp({ headers: {}, ip: '127.0.0.1' }), '127.0.0.1');
  });
});
