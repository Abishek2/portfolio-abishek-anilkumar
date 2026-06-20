import { FocusManager } from '../navigation/focus-manager';

export class ModalManager {
  private static instance: ModalManager;
  private modalContainer: HTMLDivElement | null = null;
  private isOpen: boolean = false;

  private constructor() {
    this.initListeners();
  }

  public static getInstance(): ModalManager {
    if (!ModalManager.instance) {
      ModalManager.instance = new ModalManager();
    }
    return ModalManager.instance;
  }

  private initListeners(): void {
    window.addEventListener('tv-key', (event: Event) => {
      if (!this.isOpen) return;

      const customEvent = event as CustomEvent<{ key: string }>;
      if (customEvent.detail.key === 'BACK') {
        this.close();
      }
    });
  }

  public open(title: string, paragraphs: string[]): void {
    if (this.isOpen) return;

    this.isOpen = true;

    // Create modal element
    const container = document.createElement('div');
    container.className = 'modal-backdrop active';
    container.setAttribute('data-testid', 'project-deep-dive-modal');
    container.id = 'project-modal';

    const pTags = paragraphs.map(p => `<p class="modal-text">${p}</p>`).join('');

    container.innerHTML = `
      <div class="modal-box">
        <div class="modal-header">
          <h2 class="modal-title">${title}</h2>
          <button class="modal-close-btn focusable" data-testid="modal-close-btn" id="modal-close-btn">
            <span class="close-icon">&times;</span>
            <span class="close-label">Close (ESC)</span>
          </button>
        </div>
        <div class="modal-body">
          ${pTags}
        </div>
      </div>
    `;

    document.body.appendChild(container);
    this.modalContainer = container;

    // Lock body scrolling when modal is open
    document.body.classList.add('modal-open');

    // Handle focus state push
    const focusManager = FocusManager.getInstance();
    focusManager.pushState();
    focusManager.setContextContainer(container);

    // Bind close action
    const closeBtn = container.querySelector('#modal-close-btn') as HTMLElement;
    if (closeBtn) {
      focusManager.registerSelectCallback(closeBtn, () => this.close());
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.close();
      });
      // Set immediate focus on close button or the modal content
      focusManager.focus(closeBtn);
    }
  }

  public close(): void {
    if (!this.isOpen || !this.modalContainer) return;

    this.isOpen = false;
    document.body.classList.remove('modal-open');

    // Remove element
    this.modalContainer.classList.remove('active');
    this.modalContainer.remove();
    this.modalContainer = null;

    // Restore focus
    const focusManager = FocusManager.getInstance();
    focusManager.setContextContainer(null);
    focusManager.popState();
  }

  public isModalOpen(): boolean {
    return this.isOpen;
  }
}
