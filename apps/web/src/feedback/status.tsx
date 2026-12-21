import type { ReactNode } from 'react';
import type { DeliveryState } from '@/api/types';
import { Chip, type Tone } from '@/components/ui';
import type { IconName } from '@/components/icons';
import { useI18n, type MessageKey } from '@/i18n';
import { hasDetail } from './progress';

/**
 * The chip shows the primary progress (Unread / Read / Resolved / Cancelled). When the
 * exact delivery state says more, that detail is appended so "queued" and "read" never pass for
 * "executed" and an Agent-reported result never passes for verified.
 */
export const DELIVERY_LABEL: Record<DeliveryState, MessageKey> = {
  READY: 'delivery.READY',
  QUEUED: 'delivery.QUEUED',
  ACKNOWLEDGED: 'delivery.ACKNOWLEDGED',
  IN_PROGRESS: 'delivery.IN_PROGRESS',
  RESOLVED: 'delivery.RESOLVED',
  VERIFIED: 'delivery.VERIFIED',
  CANCELLED: 'delivery.CANCELLED',
};

export function feedbackStatusBadge(state: DeliveryState): { labelKey: MessageKey; tone: Tone; icon: IconName } {
  switch (state) {
    case 'READY':
    case 'QUEUED':
      return { labelKey: 'fb.status.unread', tone: 'amber', icon: 'send' };
    case 'ACKNOWLEDGED':
    case 'IN_PROGRESS':
      return { labelKey: 'fb.status.read', tone: 'agent', icon: 'eye' };
    case 'RESOLVED':
    case 'VERIFIED':
      return { labelKey: 'fb.status.resolved', tone: 'ok', icon: 'check' };
    case 'CANCELLED':
      return { labelKey: 'fb.status.cancelled', tone: 'danger', icon: 'x' };
  }
}

export function DeliveryChip({ state }: { state: DeliveryState }): ReactNode {
  const { t } = useI18n();
  const badge = feedbackStatusBadge(state);
  const detail = hasDetail(state) ? t(DELIVERY_LABEL[state]) : null;
  return (
    <Chip tone={badge.tone} icon={badge.icon}>
      {detail ? `${t(badge.labelKey)} · ${detail}` : t(badge.labelKey)}
    </Chip>
  );
}

export const TERMINAL: readonly DeliveryState[] = ['VERIFIED', 'CANCELLED'];
