import { Injectable, Optional } from '@nestjs/common';
import { CoreApiClient } from '../../common/core-client';

/**
 * Public NodeChain read proxy.
 * Edge only — never appends, never mints.
 */
@Injectable()
export class NodechainPublicService {
  private readonly core: CoreApiClient;

  constructor(@Optional() core?: CoreApiClient) {
    this.core = core ?? new CoreApiClient();
  }

  /** Last good answers, so the public journal stays readable when Core is unreachable. */
  private readonly snapshots = new Map<string, { body: Record<string, unknown>; asOf: string }>();
  private static readonly MAX_SNAPSHOTS = 600;

  private async proxy(
    key: string,
    fn: () => Promise<{ statusCode: number; body: Record<string, unknown> }>,
  ) {
    let result: { statusCode: number; body: Record<string, unknown> };
    if (!this.core.enabled) {
      result = {
        statusCode: 503,
        body: {
          code: 'CORE_HANDOFF_DISABLED',
          message: 'Core hand-off disabled — NodeChain UI unavailable',
        },
      };
    } else {
      try {
        result = await fn();
      } catch {
        result = {
          statusCode: 503,
          body: { code: 'CORE_UNREACHABLE', message: 'NodeChain source is not reachable' },
        };
      }
    }
    if (result.statusCode === 200) {
      this.snapshots.delete(key);
      this.snapshots.set(key, { body: result.body, asOf: new Date().toISOString() });
      if (this.snapshots.size > NodechainPublicService.MAX_SNAPSHOTS) {
        const oldest = this.snapshots.keys().next().value;
        if (oldest !== undefined) this.snapshots.delete(oldest);
      }
      return result;
    }
    // 5xx / unreachable: serve the last confirmed answer, clearly marked.
    if (result.statusCode >= 500) {
      const snap = this.snapshots.get(key);
      if (snap) {
        return {
          statusCode: 200,
          body: { ...snap.body, stale: true, asOf: snap.asOf },
        };
      }
    }
    return result;
  }

  status() {
    return this.proxy('status', () => this.core.getNodechainStatus());
  }

  tip() {
    return this.proxy('tip', () => this.core.getNodechainTip());
  }

  verify() {
    return this.proxy('verify', () => this.core.getNodechainVerify());
  }

  byHeight(height: number) {
    return this.proxy(`h:${height}`, () => this.core.getNodechainByHeight(height));
  }

  byRecordId(recordId: string) {
    return this.proxy(`r:${recordId}`, () => this.core.getNodechainByRecordId(recordId));
  }

  byProcess(processId: string, limit?: number) {
    return this.proxy(`p:${processId}:${limit ?? ''}`, () => this.core.getNodechainByProcess(processId, limit));
  }

  nodes(limit?: number) {
    return this.proxy(`n:${limit ?? ''}`, () => this.core.getNodechainNodes(limit));
  }
}
