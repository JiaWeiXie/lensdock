import { describe, expect, it } from 'vitest';
import { canCommitScopedRefresh, isSameFileScope } from './filesScope';

describe('filesScope', () => {
  it('matches only identical (workspaceId, area) scopes', () => {
    expect(isSameFileScope({ workspaceId: 'ws-1', area: 'uploads' }, { workspaceId: 'ws-1', area: 'uploads' })).toBe(true);
    expect(isSameFileScope({ workspaceId: 'ws-1', area: 'uploads' }, { workspaceId: 'ws-1', area: 'downloads' })).toBe(false);
    expect(isSameFileScope({ workspaceId: 'ws-1', area: 'uploads' }, { workspaceId: 'ws-2', area: 'uploads' })).toBe(false);
  });

  it('rejects stale-closure upload/delete refreshes after a scope switch', () => {
    const uploadScope = { workspaceId: 'ws-1', area: 'uploads' as const };
    const downloadsScope = { workspaceId: 'ws-1', area: 'downloads' as const };
    // Even if a stale closure obtained the latest sequence number, scope mismatch blocks commit.
    expect(canCommitScopedRefresh(uploadScope, downloadsScope, 5, 5)).toBe(false);
    // Outdated sequence in the same scope is also rejected.
    expect(canCommitScopedRefresh(downloadsScope, downloadsScope, 4, 5)).toBe(false);
    // Matching scope and latest sequence commits.
    expect(canCommitScopedRefresh(downloadsScope, downloadsScope, 5, 5)).toBe(true);
  });
});
