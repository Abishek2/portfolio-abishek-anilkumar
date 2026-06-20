import type { TVKey } from './remote';

export class FocusManager {
  private static instance: FocusManager;
  private currentFocus: HTMLElement | null = null;
  private focusableElements: HTMLElement[] = [];
  private focusStack: HTMLElement[] = [];
  private activeContainer: HTMLElement | null = null;
  private onSelectCallbacks: Map<HTMLElement, () => void> = new Map();

  private constructor() {
    this.initListeners();
  }

  public static getInstance(): FocusManager {
    if (!FocusManager.instance) {
      FocusManager.instance = new FocusManager();
    }
    return FocusManager.instance;
  }

  /**
   * Initializes remote control listeners for spatial movement and selection.
   */
  private initListeners(): void {
    window.addEventListener('tv-key', (event: Event) => {
      const customEvent = event as CustomEvent<{ key: TVKey }>;
      const key = customEvent.detail.key;

      if (['UP', 'DOWN', 'LEFT', 'RIGHT'].includes(key)) {
        this.navigate(key as 'UP' | 'DOWN' | 'LEFT' | 'RIGHT');
      } else if (key === 'ENTER') {
        this.selectCurrent();
      }
    });

    // Handle mouse movement to sync focus on hover
    document.addEventListener('mouseover', (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest('.focusable') as HTMLElement;
      if (target && this.focusableElements.includes(target) && target !== this.currentFocus) {
        this.focus(target);
      }
    });
  }

  /**
   * Sets the active container to search for focusable elements.
   * If null, defaults to document.body.
   */
  public setContextContainer(container: HTMLElement | null): void {
    this.activeContainer = container;
    this.refresh();
  }

  /**
   * Pushes current focused element to stack (e.g. before opening a modal).
   */
  public pushState(): void {
    if (this.currentFocus) {
      this.focusStack.push(this.currentFocus);
    }
  }

  /**
   * Restores focus to the last element in the stack.
   */
  public popState(): void {
    const previous = this.focusStack.pop();
    this.refresh();
    if (previous && this.focusableElements.includes(previous)) {
      this.focus(previous);
    } else if (this.focusableElements.length > 0) {
      this.focus(this.focusableElements[0]);
    }
  }

  /**
   * Refreshes the list of focusable elements in the current context.
   */
  public refresh(): void {
    const parent = this.activeContainer || document.body;
    // Find all focusable elements that are visible (not hidden by display: none or parent visibility)
    const elements = Array.from(parent.querySelectorAll('.focusable')) as HTMLElement[];
    
    this.focusableElements = elements.filter(el => {
      // Must be visible
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
        return false;
      }
      // Check if it is inside an active modal if activeContainer is not set but modal is open
      if (!this.activeContainer) {
        const insideActiveModal = el.closest('.modal.active') || el.closest('.hbbtv-overlay.active');
        const modalsAreOpen = document.querySelector('.modal.active') || document.querySelector('.hbbtv-overlay.active');
        if (modalsAreOpen && !insideActiveModal) {
          return false;
        }
      }
      return true;
    });

    // Validate current focus
    if (this.currentFocus && !this.focusableElements.includes(this.currentFocus)) {
      this.currentFocus.classList.remove('focused');
      this.currentFocus = null;
    }

    // Default focus if nothing is focused
    if (!this.currentFocus && this.focusableElements.length > 0) {
      this.focus(this.focusableElements[0]);
    }
  }

  /**
   * Sets focus directly to a specific element.
   */
  public focus(element: HTMLElement): void {
    if (this.currentFocus) {
      this.currentFocus.classList.remove('focused');
      this.currentFocus.blur();
    }

    this.currentFocus = element;
    
    if (this.currentFocus) {
      this.currentFocus.classList.add('focused');
      this.currentFocus.focus();
      
      // Ensure the focused element is fully visible in the viewport
      this.currentFocus.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest'
      });

      // Dispatch an event to let components react to focus changes
      const event = new CustomEvent('tv-focus-changed', { detail: { element } });
      window.dispatchEvent(event);
    }
  }

  /**
   * Registers a custom Enter/select action for a specific focusable element.
   */
  public registerSelectCallback(element: HTMLElement, callback: () => void): void {
    this.onSelectCallbacks.set(element, callback);
  }

  /**
   * Triggers the selection action of the currently focused element.
   */
  public selectCurrent(): void {
    if (!this.currentFocus) return;

    // Trigger registered custom callback if it exists
    const callback = this.onSelectCallbacks.get(this.currentFocus);
    if (callback) {
      callback();
    } else {
      // Fallback: simulate click
      this.currentFocus.click();
    }
  }

  /**
   * Navigates spatially based on arrow key directions.
   */
  private navigate(direction: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'): void {
    if (this.focusableElements.length === 0) return;
    if (!this.currentFocus) {
      this.focus(this.focusableElements[0]);
      return;
    }

    const currentRect = this.currentFocus.getBoundingClientRect();
    const currentCenter = {
      x: currentRect.left + currentRect.width / 2,
      y: currentRect.top + currentRect.height / 2
    };

    let bestCandidate: HTMLElement | null = null;
    let minScore = Infinity;

    for (const candidate of this.focusableElements) {
      if (candidate === this.currentFocus) continue;

      const candidateRect = candidate.getBoundingClientRect();
      const candidateCenter = {
        x: candidateRect.left + candidateRect.width / 2,
        y: candidateRect.top + candidateRect.height / 2
      };

      // Check if candidate is in the correct direction
      const dx = candidateCenter.x - currentCenter.x;
      const dy = candidateCenter.y - currentCenter.y;

      let isCorrectDirection = false;
      let primaryDiff = 0;
      let secondaryDiff = 0;

      switch (direction) {
        case 'LEFT':
          isCorrectDirection = candidateCenter.x < currentCenter.x;
          primaryDiff = -dx;
          secondaryDiff = Math.abs(dy);
          break;
        case 'RIGHT':
          isCorrectDirection = candidateCenter.x > currentCenter.x;
          primaryDiff = dx;
          secondaryDiff = Math.abs(dy);
          break;
        case 'UP':
          isCorrectDirection = candidateCenter.y < currentCenter.y;
          primaryDiff = -dy;
          secondaryDiff = Math.abs(dx);
          break;
        case 'DOWN':
          isCorrectDirection = candidateCenter.y > currentCenter.y;
          primaryDiff = dy;
          secondaryDiff = Math.abs(dx);
          break;
      }

      if (!isCorrectDirection) continue;

      // Distance score formula: weight primary axis distance, penalize perpendicular offset
      // Standard formula uses d = primaryDiff + 3 * secondaryDiff
      const score = primaryDiff + 2.5 * secondaryDiff;

      if (score < minScore) {
        minScore = score;
        bestCandidate = candidate;
      }
    }

    if (bestCandidate) {
      this.focus(bestCandidate);
    }
  }

  public getCurrentFocus(): HTMLElement | null {
    return this.currentFocus;
  }
}
