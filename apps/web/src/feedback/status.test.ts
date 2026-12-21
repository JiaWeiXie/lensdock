import { describe, expect, it } from 'vitest';
import { feedbackStatusBadge } from './status';
import { GLOBAL_SHORTCUTS } from '@/shell/useShortcuts';
import { translate } from '@/i18n';

describe('feedbackStatusBadge', () => {
  it('maps delivery states to unread, read, resolved, and cancelled badges', () => {
    expect(feedbackStatusBadge('READY').labelKey).toBe('fb.status.unread');
    expect(feedbackStatusBadge('QUEUED').labelKey).toBe('fb.status.unread');
    expect(feedbackStatusBadge('ACKNOWLEDGED').labelKey).toBe('fb.status.read');
    expect(feedbackStatusBadge('IN_PROGRESS').labelKey).toBe('fb.status.read');
    expect(feedbackStatusBadge('RESOLVED').labelKey).toBe('fb.status.resolved');
    expect(feedbackStatusBadge('VERIFIED').labelKey).toBe('fb.status.resolved');
    expect(feedbackStatusBadge('CANCELLED').labelKey).toBe('fb.status.cancelled');
  });
});

describe('GLOBAL_SHORTCUTS and localization', () => {
  it('keeps every global shortcut localized in both zh-TW and en-US', () => {
    expect(GLOBAL_SHORTCUTS.length).toBe(5);
    for (const s of GLOBAL_SHORTCUTS) {
      expect(translate('zh-TW', s.labelKey)).not.toBe(s.labelKey);
      expect(translate('en-US', s.labelKey)).not.toBe(s.labelKey);
      expect(translate('zh-TW', s.scopeKey)).not.toBe(s.scopeKey);
      expect(translate('en-US', s.scopeKey)).not.toBe(s.scopeKey);
    }
  });
});
