import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { NodechainPublicService } from './nodechain-public.service';
import type { CoreApiClient } from '../../common/core-client';

describe('NodechainPublicService', () => {
  it('returns 503 when core hand-off disabled', async () => {
    const core = {
      enabled: false,
      getNodechainStatus: () => {
        throw new Error('should not call');
      },
    } as unknown as CoreApiClient;
    const svc = new NodechainPublicService(core);
    const r = await svc.status();
    assert.equal(r.statusCode, 503);
    assert.equal(r.body.code, 'CORE_HANDOFF_DISABLED');
  });

  it('proxies status when core enabled', async () => {
    let called = false;
    const core = {
      enabled: true,
      getNodechainStatus: async () => {
        called = true;
        return {
          statusCode: 200,
          body: { hasGenesis: true, recordCount: 1 },
        };
      },
    } as unknown as CoreApiClient;
    const svc = new NodechainPublicService(core);
    const r = await svc.status();
    assert.equal(r.statusCode, 200);
    assert.equal(r.body.hasGenesis, true);
    assert.equal(called, true);
  });

  it('serves the last confirmed answer, marked stale, when core fails', async () => {
    let up = true;
    const core = {
      enabled: true,
      getNodechainTip: async () => {
        if (!up) throw new Error('down');
        return { statusCode: 200, body: { height: 7 } };
      },
    } as unknown as CoreApiClient;
    const svc = new NodechainPublicService(core);
    assert.equal((await svc.tip()).body.stale, undefined);
    up = false;
    const r = await svc.tip();
    assert.equal(r.statusCode, 200);
    assert.equal(r.body.height, 7);
    assert.equal(r.body.stale, true);
    assert.ok(r.body.asOf);
  });

  it('still reports unavailable when nothing was ever confirmed', async () => {
    const core = { enabled: true, getNodechainTip: async () => { throw new Error('down'); } } as unknown as CoreApiClient;
    const r = await new NodechainPublicService(core).tip();
    assert.equal(r.statusCode, 503);
  });
});
