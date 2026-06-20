// Imports for styles
import './styles/global.css';
import './styles/tv-interface.css';
import './styles/responsive.css';

// Imports for data and business logic
import { portfolioData } from './data/portfolio-data';
import { RemoteControl } from './navigation/remote';
import { FocusManager } from './navigation/focus-manager';
import { ModalManager } from './ui/modals';
import { HbbTVOverlay } from './ui/overlays';
import {
  createSDKCard,
  createProjectCard,
  createExperienceCard,
  createSkillCategoryCard,
  createEducationCard
} from './ui/cards';

// Paragraphs for Project Deep Dive Modal
const DEEP_DIVE_PARAGRAPHS = [
  "I built Cross-TV SDK Lab to demonstrate JavaScript beyond the browser, deployed live on Render: a lightweight VanillaJS/ES5-compatible SDK for Smart TV-style environments, with remote-control navigation, video playback abstraction, ad-break simulation, HbbTV-style overlay behavior, telemetry, and backend diagnostics.",
  "The main challenge was designing for constrained TV environments instead of assuming a modern browser. I kept the runtime SDK framework-free, used prototype-based modules where appropriate, added ES5-compatible output, and separated the demo app from the SDK bundle. Note that the demo uses a simulated Smart TV / HbbTV / CTV-style environment, not real production Smart TV hardware.",
  "Another challenge was testing TV behavior without real devices. I solved this with device profiles, keyboard-based remote simulation, Playwright end-to-end tests, Mocha unit tests, and Supertest API tests. The GitHub repository includes SDK, backend, TV demo, tests, Docker and documentation.",
  "On the backend, I built a TypeScript Node.js service for session creation, ad-decision mocking, telemetry batching, error reporting, and diagnostics. The project is Dockerized and includes CI so it can be reviewed like a production project, not just a code sample.",
  "I used AI agents to accelerate implementation, test generation, documentation and review, but I own the architecture, trade-offs, validation and final decisions."
];

/**
 * Bootstraps the TV-style portfolio website.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Singletons
  const remoteControl = RemoteControl.getInstance();
  const focusManager = FocusManager.getInstance();
  
  // Enable remote keys listener
  remoteControl.enable();

  // 2. Render Project Showcase
  const projectContainer = document.getElementById('featured-project-container');
  if (projectContainer) {
    const projectCard = createProjectCard(portfolioData.featuredProject, () => {
      ModalManager.getInstance().open(
        `Project Deep Dive: ${portfolioData.featuredProject.title}`,
        DEEP_DIVE_PARAGRAPHS
      );
    });
    projectContainer.appendChild(projectCard);
  }

  // 3. Render SDK Stack Grids
  const sdkGrid = document.getElementById('sdk-grid-container');
  if (sdkGrid) {
    portfolioData.sdkStack.forEach(sdk => {
      sdkGrid.appendChild(createSDKCard(sdk));
    });
  }

  // 4. Render Experience Timeline
  const timelineContainer = document.getElementById('timeline-container');
  if (timelineContainer) {
    portfolioData.experience.forEach(exp => {
      timelineContainer.appendChild(createExperienceCard(exp));
    });
  }

  // 5. Render Testing & Quality Panel
  const testingToolsContainer = document.getElementById('testing-tools-container');
  if (testingToolsContainer) {
    portfolioData.testingQuality.tools.forEach(tool => {
      const div = document.createElement('div');
      div.className = 'testing-item';
      div.innerHTML = `
        <span class="testing-item-header">${tool.name}</span>
        <span class="testing-item-desc">${tool.description}</span>
      `;
      testingToolsContainer.appendChild(div);
    });
  }

  const deviceProfilesContainer = document.getElementById('device-profiles-container');
  if (deviceProfilesContainer) {
    portfolioData.testingQuality.deviceProfiles.forEach((profile, index) => {
      const row = document.createElement('div');
      row.className = 'profile-row focusable';
      row.tabIndex = 0;
      row.setAttribute('data-testid', `device-profile-row-${index}`);
      row.innerHTML = `
        <span class="profile-name">${profile.name}</span>
        <span class="profile-val">${profile.description}</span>
      `;
      deviceProfilesContainer.appendChild(row);
    });
  }

  // 6. Render Skills Inventory
  const skillsGrid = document.getElementById('skills-grid-container');
  if (skillsGrid) {
    portfolioData.skills.forEach((skillCat, index) => {
      skillsGrid.appendChild(createSkillCategoryCard(skillCat, index));
    });
  }

  // 7. Render Education & Certifications
  const eduGrid = document.getElementById('edu-grid-container');
  if (eduGrid) {
    portfolioData.education.forEach((edu, index) => {
      eduGrid.appendChild(createEducationCard(edu, index));
    });
  }

  const certsListContainer = document.getElementById('certs-list-container');
  if (certsListContainer) {
    portfolioData.certifications.forEach((cert, index) => {
      const div = document.createElement('div');
      div.className = 'cert-item focusable';
      div.tabIndex = 0;
      div.setAttribute('data-testid', `cert-item-${index}`);
      div.innerHTML = `
        <span class="cert-name">${cert.name}</span>
        <span class="cert-badge ${cert.status.toLowerCase().replace(/ /g, '-')}">${cert.status}</span>
      `;
      certsListContainer.appendChild(div);
    });
  }

  // 8. Build and Render the Virtual Remote Control Simulator
  buildVirtualRemote();

  // 9. Initialize the HbbTV Red Button Overlay
  HbbTVOverlay.getInstance();

  // 10. Scan and establish focus elements
  focusManager.refresh();
  
  // Set default initial focus on Hero CTA
  const primaryCTA = document.getElementById('hero-cta-primary');
  if (primaryCTA) {
    focusManager.focus(primaryCTA);
  }
});

/**
 * Builds and injects the floating visual TV remote panel, binding buttons.
 */
function buildVirtualRemote(): void {
  const remoteDiv = document.createElement('div');
  remoteDiv.className = 'virtual-remote';
  remoteDiv.setAttribute('data-testid', 'virtual-remote-panel');
  remoteDiv.innerHTML = `
    <div class="virtual-remote-title">TV REMOTE</div>
    <div class="remote-power-row">
      <button class="remote-btn remote-btn-power" id="vremote-power" title="Restart Portfolio" aria-label="Restart Portfolio">⏻</button>
      <button class="remote-btn remote-btn-red" id="vremote-red" title="HbbTV Red Button (R)" aria-label="HbbTV Mode">R</button>
    </div>
    <div class="remote-dpad">
      <button class="dpad-btn dpad-up" id="vremote-up" title="Arrow Up" aria-label="Up">▲</button>
      <button class="dpad-btn dpad-down" id="vremote-down" title="Arrow Down" aria-label="Down">▼</button>
      <button class="dpad-btn dpad-left" id="vremote-left" title="Arrow Left" aria-label="Left">◀</button>
      <button class="dpad-btn dpad-right" id="vremote-right" title="Arrow Right" aria-label="Right">▶</button>
      <button class="dpad-ok" id="vremote-ok" title="Enter / Select" aria-label="Select">OK</button>
    </div>
    <div class="remote-control-row">
      <button class="remote-btn remote-btn-back" id="vremote-back" title="Back / Escape" aria-label="Back">Back</button>
    </div>
  `;
  document.body.appendChild(remoteDiv);

  // Helper dispatch utility
  const dispatchKey = (key: string) => {
    const event = new CustomEvent('tv-key', { detail: { key } });
    window.dispatchEvent(event);
  };

  // Bind click listeners for Virtual Remote Control Simulator
  document.getElementById('vremote-up')?.addEventListener('click', () => dispatchKey('UP'));
  document.getElementById('vremote-down')?.addEventListener('click', () => dispatchKey('DOWN'));
  document.getElementById('vremote-left')?.addEventListener('click', () => dispatchKey('LEFT'));
  document.getElementById('vremote-right')?.addEventListener('click', () => dispatchKey('RIGHT'));
  document.getElementById('vremote-ok')?.addEventListener('click', () => dispatchKey('ENTER'));
  document.getElementById('vremote-back')?.addEventListener('click', () => dispatchKey('BACK'));
  document.getElementById('vremote-red')?.addEventListener('click', () => dispatchKey('RED'));
  
  // Power button reloads the web application
  document.getElementById('vremote-power')?.addEventListener('click', () => {
    window.location.reload();
  });
}
