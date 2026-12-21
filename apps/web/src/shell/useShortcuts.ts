import { useEffect } from 'react';
import type { MessageKey } from '@/i18n';

export interface ShortcutActions {
  toggleControl: () => void;
  captureDesktop: () => void;
  toggleFullscreen: () => void;
  toggleFit: () => void;
  toggleDock: () => void;
}

export interface GlobalShortcutSpec {
  code: string;
  keys: string;
  action: keyof ShortcutActions;
  labelKey: MessageKey;
  scopeKey: MessageKey;
}

/** Single source of truth for global keyboard shortcuts (Settings table + runtime listener). */
export const GLOBAL_SHORTCUTS: readonly GlobalShortcutSpec[] = [
  { code: 'KeyK', keys: 'Alt+Shift+K', action: 'toggleControl', labelKey: 'shortcut.control', scopeKey: 'shortcut.scope.desktop' },
  { code: 'KeyC', keys: 'Alt+Shift+C', action: 'captureDesktop', labelKey: 'shortcut.capture', scopeKey: 'shortcut.scope.global' },
  { code: 'KeyF', keys: 'Alt+Shift+F', action: 'toggleFullscreen', labelKey: 'shortcut.fullscreen', scopeKey: 'shortcut.scope.desktop' },
  { code: 'KeyM', keys: 'Alt+Shift+M', action: 'toggleFit', labelKey: 'shortcut.fit', scopeKey: 'shortcut.scope.desktop' },
  { code: 'KeyD', keys: 'Alt+Shift+D', action: 'toggleDock', labelKey: 'shortcut.dock', scopeKey: 'shortcut.scope.global' },
];

/** Shortcuts are Alt+Shift+<key>, matched by physical key so they do not depend on the keyboard layout. */
const MAP: Record<string, keyof ShortcutActions> = Object.fromEntries(
  GLOBAL_SHORTCUTS.map((s) => [s.code, s.action]),
) as Record<string, keyof ShortcutActions>;

/** True when the keystroke belongs to text entry or to the remote desktop and must be left alone. */
export function isForeignInput(e: KeyboardEvent): boolean {
  // IME composition: never intercept (keyCode 229 is the legacy composition marker).
  if (e.isComposing || e.keyCode === 229) return true;
  const el = e.target;
  if (!(el instanceof HTMLElement)) return false;
  if (el.isContentEditable) return true;
  const tag = el.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  // The remote desktop canvas owns the keyboard while it is focused.
  return tag === 'CANVAS';
}

export function useShortcuts(enabled: boolean, actions: ShortcutActions): void {
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.defaultPrevented || !e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey) return;
      if (isForeignInput(e)) return;
      const action = MAP[e.code];
      if (!action) return;
      e.preventDefault();
      actions[action]();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled, actions]);
}
