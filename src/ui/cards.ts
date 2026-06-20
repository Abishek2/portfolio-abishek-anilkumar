import type { Project, SDKComponent, Experience, SkillCategory, Education } from '../data/portfolio-data';
import { FocusManager } from '../navigation/focus-manager';

export function createSDKCard(sdk: SDKComponent): HTMLElement {
  const card = document.createElement('div');
  card.className = 'sdk-card focusable';
  card.tabIndex = 0;
  card.setAttribute('data-testid', `sdk-card-${sdk.id}`);
  card.innerHTML = `
    <div class="sdk-card-glow"></div>
    <div class="sdk-card-content">
      <div class="sdk-card-icon-wrapper">
        <span class="sdk-card-code-icon">&lt;/&gt;</span>
      </div>
      <h3 class="sdk-card-title">${sdk.name}</h3>
      <p class="sdk-card-desc">${sdk.description}</p>
    </div>
  `;
  return card;
}

export function createProjectCard(project: Project, onDeepDive: () => void): HTMLElement {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.setAttribute('data-testid', `project-card-${project.id}`);

  // Badges rendering
  const tagsHtml = project.tags
    .map(tag => `<span class="project-tag-badge">${tag}</span>`)
    .join('');

  card.innerHTML = `
    <div class="project-card-header">
      <div class="project-badge">Featured System</div>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-subtitle">${project.subtitle}</p>
    </div>
    <p class="project-description">${project.description}</p>
    
    <div class="project-tags-grid">
      ${tagsHtml}
    </div>

    <div class="project-honesty-note">
      <span class="info-icon">ℹ</span>
      <span><strong>Architecture Honesty:</strong> This is a simulated Smart TV / HbbTV / CTV-style environment built for showcasing TV SDK constraints. No production Smart TV deployment is claimed.</span>
    </div>

    <div class="project-actions">
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary focusable" data-testid="project-github-btn">
        <svg class="btn-icon" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
        View GitHub Repo
      </a>
      <a href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary focusable" data-testid="project-demo-btn">
        <svg class="btn-icon" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14zm-10-7h9v6h-9z"/></svg>
        View Live Demo
      </a>
      <button class="btn btn-glow focusable" id="project-deep-dive-trigger" data-testid="project-deep-dive-btn">
        <svg class="btn-icon" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        Project Deep Dive
      </button>
    </div>
    <div class="project-render-note" style="margin-top: 1.25rem; font-size: 0.85rem; color: var(--text-secondary); opacity: 0.85; display: flex; align-items: center; gap: 0.5rem;">
      <span style="color: var(--color-primary); font-size: 1.1rem; line-height: 1;">⚡</span>
      <span>Render free services may take a few seconds to wake up on first load.</span>
    </div>
  `;

  // Attach event listener for the Deep Dive button
  const trigger = card.querySelector('#project-deep-dive-trigger') as HTMLButtonElement;
  if (trigger) {
    FocusManager.getInstance().registerSelectCallback(trigger, onDeepDive);
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      onDeepDive();
    });
  }

  return card;
}

export function createExperienceCard(exp: Experience): HTMLElement {
  const card = document.createElement('div');
  card.className = 'timeline-card focusable';
  card.tabIndex = 0;
  card.setAttribute('data-testid', `experience-card-${exp.id}`);

  const bulletsHtml = exp.highlights
    .map(hl => `<li>${hl}</li>`)
    .join('');

  card.innerHTML = `
    <div class="timeline-dot"></div>
    <div class="timeline-header">
      <div class="timeline-meta">
        <span class="timeline-period">${exp.period}</span>
        <span class="timeline-location">${exp.location}</span>
      </div>
      <h3 class="timeline-role">${exp.role}</h3>
      <h4 class="timeline-company">${exp.company}</h4>
    </div>
    <ul class="timeline-highlights">
      ${bulletsHtml}
    </ul>
  `;

  return card;
}

export function createSkillCategoryCard(skillCat: SkillCategory, index: number): HTMLElement {
  const card = document.createElement('div');
  card.className = 'skill-card focusable';
  card.tabIndex = 0;
  card.setAttribute('data-testid', `skill-card-cat-${index}`);

  const tagsHtml = skillCat.skills
    .map(skill => `<span class="skill-tag">${skill}</span>`)
    .join('');

  card.innerHTML = `
    <h3 class="skill-category-title">${skillCat.category}</h3>
    <div class="skills-tags-container">
      ${tagsHtml}
    </div>
  `;

  return card;
}

export function createEducationCard(edu: Education, index: number): HTMLElement {
  const card = document.createElement('div');
  card.className = 'edu-card focusable';
  card.tabIndex = 0;
  card.setAttribute('data-testid', `edu-card-${index}`);
  
  card.innerHTML = `
    <div class="edu-card-glow"></div>
    <div class="edu-card-content">
      <span class="edu-period">${edu.period}</span>
      <h3 class="edu-degree">${edu.degree}</h3>
      <div class="edu-meta">
        <span class="edu-school">${edu.school}</span>
        <span class="edu-location">${edu.location}</span>
      </div>
    </div>
  `;

  return card;
}
