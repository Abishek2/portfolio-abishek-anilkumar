import { FocusManager } from '../navigation/focus-manager';

export class HbbTVOverlay {
  private static instance: HbbTVOverlay;
  private overlayElement: HTMLDivElement | null = null;
  private teaserElement: HTMLDivElement | null = null;
  private isOpen: boolean = false;

  private constructor() {
    this.createTeaser();
    this.initListeners();
  }

  public static getInstance(): HbbTVOverlay {
    if (!HbbTVOverlay.instance) {
      HbbTVOverlay.instance = new HbbTVOverlay();
    }
    return HbbTVOverlay.instance;
  }

  private createTeaser(): void {
    const teaser = document.createElement('div');
    teaser.className = 'hbbtv-teaser';
    teaser.setAttribute('data-testid', 'hbbtv-teaser');
    teaser.innerHTML = `
      <span class="red-dot-icon"></span>
      <span class="teaser-text">Press <kbd class="teaser-kbd">R</kbd> for HbbTV Mode</span>
    `;
    teaser.addEventListener('click', () => this.toggle());
    document.body.appendChild(teaser);
    this.teaserElement = teaser;
  }

  private initListeners(): void {
    window.addEventListener('tv-key', (event: Event) => {
      const customEvent = event as CustomEvent<{ key: string }>;
      const key = customEvent.detail.key;

      if (key === 'RED') {
        this.toggle();
      } else if (this.isOpen) {
        if (key === 'BACK') {
          this.close();
        }
      }
    });

    // Handle extra hotkeys for color buttons while the overlay is open
    window.addEventListener('keydown', (event: KeyboardEvent) => {
      if (!this.isOpen) return;

      switch (event.key.toLowerCase()) {
        case 'g': // Green button
          this.triggerAction('email');
          event.preventDefault();
          break;
        case 'y': // Yellow button
          this.triggerAction('github');
          event.preventDefault();
          break;
        case 'b': // Blue button
          this.triggerAction('linkedin');
          event.preventDefault();
          break;
      }
    });
  }

  public toggle(): void {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  public open(): void {
    if (this.isOpen) return;
    this.isOpen = true;

    // Hide teaser while overlay is active
    if (this.teaserElement) {
      this.teaserElement.classList.add('hidden');
    }

    const overlay = document.createElement('div');
    overlay.className = 'hbbtv-overlay active';
    overlay.setAttribute('data-testid', 'hbbtv-overlay-panel');

    overlay.innerHTML = `
      <div class="hbbtv-panel">
        <div class="hbbtv-header">
          <div class="hbbtv-badge">HbbTV Red Button Mode</div>
          <h2 class="hbbtv-title">Hybrid Broadcast Overlay</h2>
        </div>
        
        <div class="hbbtv-body">
          <p class="hbbtv-section-title">Why a Smart TV Layout?</p>
          <p class="hbbtv-text">
            Smart TV / HbbTV devices represent highly constrained environments: low memory (&lt;512MB), older JavaScript engines (ES5), and absolute reliance on directional spatial remote control inputs.
          </p>
          <p class="hbbtv-text">
            This portfolio demonstrates engineering for those constraints using framework-free TypeScript compiled to raw ES5-compatible code, implementing custom spatial focus calculations, custom key handling, and light memory allocations.
          </p>

          <p class="hbbtv-section-title">Cross-TV SDK Lab Features</p>
          <ul class="hbbtv-list">
            <li>Zero-dependency EventBus</li>
            <li>Universal Remote Mapping</li>
            <li>Linear Ad Sequence Scheduler</li>
            <li>Low-Overhead Telemetry Buffer</li>
          </ul>
        </div>

        <div class="hbbtv-color-buttons">
          <button class="color-btn red focusable" data-testid="hbbtv-red-btn" id="hbbtv-close-btn">
            <span class="color-dot red-dot"></span>
            <span class="color-label">Exit (R)</span>
          </button>
          <button class="color-btn green focusable" data-testid="hbbtv-green-btn" id="hbbtv-email-btn">
            <span class="color-dot green-dot"></span>
            <span class="color-label">Email (G)</span>
          </button>
          <button class="color-btn yellow focusable" data-testid="hbbtv-yellow-btn" id="hbbtv-github-btn">
            <span class="color-dot yellow-dot"></span>
            <span class="color-label">GitHub (Y)</span>
          </button>
          <button class="color-btn blue focusable" data-testid="hbbtv-blue-btn" id="hbbtv-linkedin-btn">
            <span class="color-dot blue-dot"></span>
            <span class="color-label">LinkedIn (B)</span>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    this.overlayElement = overlay;

    // Enable body scroll restriction
    document.body.classList.add('hbbtv-open');

    // Register button callbacks
    const focusManager = FocusManager.getInstance();
    focusManager.pushState();
    focusManager.setContextContainer(overlay);

    const closeBtn = overlay.querySelector('#hbbtv-close-btn') as HTMLElement;
    const emailBtn = overlay.querySelector('#hbbtv-email-btn') as HTMLElement;
    const githubBtn = overlay.querySelector('#hbbtv-github-btn') as HTMLElement;
    const linkedinBtn = overlay.querySelector('#hbbtv-linkedin-btn') as HTMLElement;

    if (closeBtn) {
      focusManager.registerSelectCallback(closeBtn, () => this.close());
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.close();
      });
    }

    if (emailBtn) {
      focusManager.registerSelectCallback(emailBtn, () => this.triggerAction('email'));
      emailBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.triggerAction('email');
      });
    }

    if (githubBtn) {
      focusManager.registerSelectCallback(githubBtn, () => this.triggerAction('github'));
      githubBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.triggerAction('github');
      });
    }

    if (linkedinBtn) {
      focusManager.registerSelectCallback(linkedinBtn, () => this.triggerAction('linkedin'));
      linkedinBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.triggerAction('linkedin');
      });
    }

    // Set focus on exit button by default
    if (closeBtn) {
      focusManager.focus(closeBtn);
    }
  }

  public close(): void {
    if (!this.isOpen || !this.overlayElement) return;

    this.isOpen = false;
    document.body.classList.remove('hbbtv-open');

    // Show teaser again
    if (this.teaserElement) {
      this.teaserElement.classList.remove('hidden');
    }

    // Remove element
    this.overlayElement.classList.remove('active');
    this.overlayElement.remove();
    this.overlayElement = null;

    // Restore focus
    const focusManager = FocusManager.getInstance();
    focusManager.setContextContainer(null);
    focusManager.popState();
  }

  private triggerAction(type: 'email' | 'github' | 'linkedin'): void {
    switch (type) {
      case 'email':
        window.location.href = 'mailto:abishek.anilkumar33@gmail.com?subject=TV%20Frameworks%20Role%20Inquiry';
        break;
      case 'github':
        window.open('https://github.com/Abishek2', '_blank');
        break;
      case 'linkedin':
        window.open('https://linkedin.com/in/abishek-a', '_blank');
        break;
    }
  }

  public isOverlayOpen(): boolean {
    return this.isOpen;
  }
}
