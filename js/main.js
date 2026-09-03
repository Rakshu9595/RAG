/**
 * Rakshitha L U Portfolio - Main Entry Point & Component Render Engine
 * Initializes core layout rendering, typing animation, and dynamic resume items.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroTyping();
  renderAboutHighlights();
  renderSkills();
  renderExperience();
  renderEducation();
  renderAchievements();
  renderCertificationsAndLanguages();
});

/**
 * Hero Subtitle Dynamic Typing Animation
 * Checks prefers-reduced-motion before running
 */
function initHeroTyping() {
  const typingElement = document.getElementById('hero-typing-text');
  if (!typingElement || typeof PORTFOLIO_DATA === 'undefined') return;

  // Respect reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    typingElement.textContent = PORTFOLIO_DATA.personal.subtitles[0];
    return;
  }

  const titles = PORTFOLIO_DATA.personal.subtitles;
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      typingElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentTitle.length) {
      typeSpeed = 2200; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/**
 * Render About Section Summary & Highlights
 */
function renderAboutHighlights() {
  const summaryEl = document.getElementById('about-summary-text');
  if (summaryEl && typeof PORTFOLIO_DATA !== 'undefined') {
    summaryEl.textContent = PORTFOLIO_DATA.personal.summary;
  }
}

/**
 * Render Categorized Skills Section
 */
function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container || typeof PORTFOLIO_DATA === 'undefined') return;

  container.innerHTML = '';

  PORTFOLIO_DATA.skills.forEach(skillCat => {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-6 col-lg-4 mb-4';

    const tagsHtml = skillCat.items
      .map(item => `<span class="skill-tag">${item}</span>`)
      .join('');

    col.innerHTML = `
      <div class="skill-card">
        <div class="skill-card-header">
          <div class="skill-card-icon">
            <i class="bi bi-${skillCat.icon}" aria-hidden="true"></i>
          </div>
          <h3 class="skill-card-title">${skillCat.category}</h3>
        </div>
        <div class="skill-tags">
          ${tagsHtml}
        </div>
      </div>
    `;

    container.appendChild(col);
  });
}

/**
 * Render Timeline Experience
 */
function renderExperience() {
  const container = document.getElementById('experience-timeline');
  if (!container || typeof PORTFOLIO_DATA === 'undefined') return;

  container.innerHTML = '';

  PORTFOLIO_DATA.experience.forEach(exp => {
    const item = document.createElement('article');
    item.className = 'timeline-item';

    const highlightsHtml = exp.highlights
      .map(hl => `<li>${hl}</li>`)
      .join('');

    item.innerHTML = `
      <div class="timeline-dot" aria-hidden="true"></div>
      <div class="timeline-card">
        <header class="timeline-header">
          <div>
            <h3 class="timeline-role">${exp.role}</h3>
            <div class="timeline-org">${exp.organization}</div>
          </div>
          <time class="timeline-period">${exp.period}</time>
        </header>
        <p class="small text-muted mb-2"><i class="bi bi-geo-alt-fill me-1" aria-hidden="true"></i>${exp.location} • <span class="fw-bold">${exp.type}</span></p>
        <ul class="timeline-list">
          ${highlightsHtml}
        </ul>
      </div>
    `;

    container.appendChild(item);
  });
}

/**
 * Render Timeline Education
 */
function renderEducation() {
  const container = document.getElementById('education-timeline');
  if (!container || typeof PORTFOLIO_DATA === 'undefined') return;

  container.innerHTML = '';

  PORTFOLIO_DATA.education.forEach(edu => {
    const item = document.createElement('article');
    item.className = 'timeline-item';

    item.innerHTML = `
      <div class="timeline-dot" aria-hidden="true"></div>
      <div class="timeline-card">
        <header class="timeline-header">
          <div>
            <h3 class="timeline-role">${edu.degree}</h3>
            <div class="timeline-org">${edu.institution}${edu.university ? ` (${edu.university})` : ''}</div>
          </div>
          <time class="timeline-period">${edu.period}</time>
        </header>
        ${edu.location ? `<p class="small text-muted mb-2"><i class="bi bi-geo-alt-fill me-1" aria-hidden="true"></i>${edu.location}</p>` : ''}
        <p class="timeline-desc mb-0">${edu.details}</p>
      </div>
    `;

    container.appendChild(item);
  });
}

/**
 * Render Hackathons & Achievements
 */
function renderAchievements() {
  const container = document.getElementById('achievements-container');
  if (!container || typeof PORTFOLIO_DATA === 'undefined') return;

  container.innerHTML = '';

  PORTFOLIO_DATA.achievements.forEach(ach => {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-6 col-lg-4 mb-4';

    col.innerHTML = `
      <article class="achievement-card">
        <span class="achievement-badge">${ach.badge}</span>
        <h3 class="achievement-title">${ach.title}</h3>
        <div class="achievement-event">${ach.event} • ${ach.year}</div>
        <p class="achievement-desc">${ach.description}</p>
      </article>
    `;

    container.appendChild(col);
  });
}

/**
 * Render Certifications & Languages Cards
 */
function renderCertificationsAndLanguages() {
  const certContainer = document.getElementById('certifications-list');
  const langContainer = document.getElementById('languages-list');

  if (certContainer && typeof PORTFOLIO_DATA !== 'undefined') {
    certContainer.innerHTML = '';
    PORTFOLIO_DATA.certifications.forEach(cert => {
      const li = document.createElement('li');
      li.className = 'info-card-item';
      li.innerHTML = `<i class="bi bi-patch-check-fill info-card-icon" aria-hidden="true"></i> <span>${cert}</span>`;
      certContainer.appendChild(li);
    });
  }

  if (langContainer && typeof PORTFOLIO_DATA !== 'undefined') {
    langContainer.innerHTML = '';
    PORTFOLIO_DATA.languages.forEach(lang => {
      const li = document.createElement('li');
      li.className = 'info-card-item';
      li.innerHTML = `
        <i class="bi bi-translate info-card-icon" aria-hidden="true"></i>
        <span>${lang.name}</span>
        <span class="lang-level-badge">${lang.proficiency}</span>
      `;
      langContainer.appendChild(li);
    });
  }
}
