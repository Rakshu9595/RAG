/**
 * Rakshitha L U Portfolio - Project Filter & Showcase Module
 * Accessible project filtering with ARIA live region updates and keyboard accessibility.
 */

const ProjectsManager = (() => {
  const filterContainer = document.getElementById('project-filter-bar');
  const projectGrid = document.getElementById('project-grid');
  const liveAnnouncer = document.getElementById('a11y-announcer');

  const renderProjects = (filterCategory = 'All') => {
    if (!projectGrid || typeof PORTFOLIO_DATA === 'undefined') return;

    projectGrid.innerHTML = '';
    
    const filteredProjects = PORTFOLIO_DATA.projects.filter(project => {
      if (filterCategory === 'All') return true;
      return project.category.includes(filterCategory);
    });

    if (filteredProjects.length === 0) {
      projectGrid.innerHTML = `
        <div class="col-12 text-center py-5">
          <p class="fs-5 text-muted">No projects found matching category "${filterCategory}".</p>
        </div>
      `;
      announceFilterChange(filterCategory, 0);
      return;
    }

    filteredProjects.forEach(project => {
      const col = document.createElement('div');
      col.className = 'col-12 col-md-6 col-lg-4 mb-4';

      const techBadges = project.technologies
        .map(tech => `<span class="tech-badge">${tech}</span>`)
        .join('');

      const featureItems = project.features
        .slice(0, 3)
        .map(feat => `<li>${feat}</li>`)
        .join('');

      col.innerHTML = `
        <article class="project-card" aria-label="${project.title}">
          <div class="project-card-image">
            <img src="${project.image}" alt="Visual interface preview of ${project.title}" loading="lazy" width="800" height="450">
          </div>
          <div class="project-card-body">
            <h3 class="project-card-title">${project.title}</h3>
            <div class="project-tech-stack">
              ${techBadges}
            </div>
            <p class="project-card-description">${project.description}</p>
            <ul class="project-features-list">
              ${featureItems}
            </ul>
            <div class="project-card-footer">
              ${project.github ? `<a href="${project.github}" class="btn btn-sm btn-secondary-custom" target="_blank" rel="noopener noreferrer" aria-label="View source code for ${project.title} on GitHub"><i class="bi bi-github" aria-hidden="true"></i> GitHub</a>` : ''}
              ${project.demo ? `<a href="${project.demo}" class="btn btn-sm btn-primary-custom" target="_blank" rel="noopener noreferrer" aria-label="Open live demonstration of ${project.title}"><i class="bi bi-box-arrow-up-right" aria-hidden="true"></i> Live Demo</a>` : ''}
            </div>
          </div>
        </article>
      `;

      projectGrid.appendChild(col);
    });

    announceFilterChange(filterCategory, filteredProjects.length);
  };

  const announceFilterChange = (category, count) => {
    if (liveAnnouncer) {
      liveAnnouncer.textContent = `Showing ${count} project${count === 1 ? '' : 's'} for category ${category}.`;
    }
  };

  const initFilters = () => {
    if (!filterContainer) return;

    const categories = ['All', 'Frontend', 'AI/ML', 'Healthcare', 'Smart City', 'Dashboard', 'UI/UX'];
    filterContainer.innerHTML = '';

    categories.forEach((cat, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-filter ${index === 0 ? 'active' : ''}`;
      btn.textContent = cat;
      btn.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
      btn.setAttribute('data-category', cat);
      btn.setAttribute('aria-label', `Filter projects by ${cat}`);

      btn.addEventListener('click', () => {
        document.querySelectorAll('.btn-filter').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        renderProjects(cat);
      });

      filterContainer.appendChild(btn);
    });
  };

  const init = () => {
    initFilters();
    renderProjects('All');
  };

  return { init, renderProjects };
})();

document.addEventListener('DOMContentLoaded', ProjectsManager.init);
