export type TVKey = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | 'ENTER' | 'BACK' | 'RED';

export class RemoteControl {
  private static instance: RemoteControl;
  private isEnabled: boolean = true;

  private constructor() {
    this.initListeners();
  }

  public static getInstance(): RemoteControl {
    if (!RemoteControl.instance) {
      RemoteControl.instance = new RemoteControl();
    }
    return RemoteControl.instance;
  }

  public enable(): void {
    this.isEnabled = true;
  }

  public disable(): void {
    this.isEnabled = false;
  }

  private initListeners(): void {
    window.addEventListener('keydown', (event: KeyboardEvent) => {
      if (!this.isEnabled) return;

      const tvKey = this.mapKeyCode(event);
      if (tvKey) {
        // Prevent default actions for standard navigation keys to avoid scrolling issues during key navigation
        if (['UP', 'DOWN', 'LEFT', 'RIGHT', 'ENTER', 'BACK'].includes(tvKey)) {
          // Exception: allow backspace/escape to propagate if we want, but let's prevent default on arrows to prevent double scroll
          if (tvKey !== 'BACK' || event.key === 'Backspace') {
            // If they are focusing an input or textarea, don't hijack keys
            const activeEl = document.activeElement;
            const isInput = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA');
            if (!isInput) {
              event.preventDefault();
            } else {
              // If input is focused, only hijack UP/DOWN/LEFT/RIGHT if needed, but let's let standard editing happen
              if (event.key === 'Enter') return; // let enter proceed
            }
          }
        }

        this.dispatchKey(tvKey);
      }
    });
  }

  private mapKeyCode(event: KeyboardEvent): TVKey | null {
    // Normal keyboard key strings
    switch (event.key) {
      case 'ArrowUp':
        return 'UP';
      case 'ArrowDown':
        return 'DOWN';
      case 'ArrowLeft':
        return 'LEFT';
      case 'ArrowRight':
        return 'RIGHT';
      case 'Enter':
        return 'ENTER';
      case 'Escape':
      case 'Backspace':
        return 'BACK';
      case 'r':
      case 'R':
        return 'RED';
    }

    // Smart TV key codes
    const keyCode = event.keyCode;
    switch (keyCode) {
      case 37: // Left
        return 'LEFT';
      case 38: // Up
        return 'UP';
      case 39: // Right
        return 'RIGHT';
      case 40: // Down
        return 'DOWN';
      case 13: // Enter
        return 'ENTER';
      case 8: // Backspace (HbbTV / browsers)
      case 27: // Escape
      case 10009: // Tizen Return
      case 461: // LG webOS Return
        return 'BACK';
      case 403: // HbbTV Red Button
      case 19: // Pause / Red button mapping on some boxes
        return 'RED';
    }

    return null;
  }

  private dispatchKey(key: TVKey): void {
    const event = new CustomEvent('tv-key', { detail: { key } });
    window.dispatchEvent(event);
  }
}
