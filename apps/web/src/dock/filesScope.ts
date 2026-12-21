import type { FileArea } from '@/api/types';

export interface FileScope {
  workspaceId: string;
  area: FileArea;
}

export function isSameFileScope(a: FileScope, b: FileScope): boolean {
  return a.workspaceId === b.workspaceId && a.area === b.area;
}

export function canCommitScopedRefresh(
  requestScope: FileScope,
  activeScope: FileScope,
  requestSeq: number,
  latestSeq: number,
): boolean {
  return requestSeq === latestSeq && isSameFileScope(requestScope, activeScope);
}
