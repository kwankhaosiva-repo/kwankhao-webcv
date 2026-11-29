/**
 * Kwankhao Sivasomboon — AI & Software Engineering Portfolio
 * Interactive Application Controller (Executive Workbench: Carbon Dark / Swiss Paper Light)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global App State
  const state = {
    theme: localStorage.getItem('theme') || 'dark',
    activeCategory: 'all',
    searchQuery: '',
    selectedSkill: null,
    projects: window.PORTFOLIO_DATA?.projects || [],
    companyProjects: window.PORTFOLIO_DATA?.companyProjects || [],
    personalProjects: window.PORTFOLIO_DATA?.personalProjects || [],
    resume: window.PORTFOLIO_DATA?.resume || {},
    categories: window.PORTFOLIO_DATA?.categories || [],
    startupLearnings: window.PORTFOLIO_DATA?.startupLearnings || []
  };

  // Init Components
  initTheme();
  initNavigation();
  initCollapsibleSections();
  initSkillsMatrix();
  initStartupLearnings();
  initCategoryFilters();
  initProjectSearch();
  renderProjects();
  initExperienceTimeline();
  initEducation();
  initCounters();
  initModals();

  /* ==========================================================================
     1. Theme Management (Dark / Light Toggle)
     ========================================================================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const label = document.getElementById('theme-toggle-label');
    if (label) {
      label.textContent = theme === 'dark' ? 'Light' : 'Dark';
    }
  }

  function initTheme() {
    applyTheme(state.theme);
    const themeBtn = document.getElementById('theme-toggle-btn');

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme(state.theme);
        localStorage.setItem('theme', state.theme);
      });
    }
  }

  /* ==========================================================================
     2. Navigation & Scroll Watcher
     ========================================================================== */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    window.addEventListener('scroll', () => {
      if (!navbar) return;
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => mobileDrawer.classList.add('open'));
      if (closeDrawerBtn) {
        closeDrawerBtn.addEventListener('click', () => mobileDrawer.classList.remove('open'));
      }
      mobileLinks.forEach(link => {
        link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
      });
    }

    const badge = document.getElementById('project-count-badge');
    if (badge) badge.textContent = state.projects.length;

    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        const hash = link.getAttribute('href');
        if (hash && hash.length > 1) {
          const targetId = hash.substring(1);
          window.openCollapsibleSection(targetId);
        }
      });
    });
  }

  /* ==========================================================================
     3. Linear Collapsible Sections (Folded by default)
     ========================================================================== */
  function initCollapsibleSections() {
    const barItems = document.querySelectorAll('.section-bar-item');

    barItems.forEach(item => {
      const header = item.querySelector('.section-bar-header');
      const icon = item.querySelector('.bar-icon');

      if (!header) return;

      header.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        header.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (icon) icon.textContent = isOpen ? '−' : '+';
      });

      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          header.click();
        }
      });
    });
  }

  window.openCollapsibleSection = function(sectionId) {
    const item = document.getElementById(sectionId);
    if (item && item.classList.contains('section-bar-item')) {
      item.classList.add('is-open');
      const header = item.querySelector('.section-bar-header');
      const icon = item.querySelector('.bar-icon');
      if (header) header.setAttribute('aria-expanded', 'true');
      if (icon) icon.textContent = '−';
    }
  };

  /* ==========================================================================
     4. Technical Skills Matrix
     ========================================================================== */
  function initSkillsMatrix() {
    const container = document.getElementById('skills-matrix-container');
    if (!container || !state.resume?.skills) return;

    const domainConfigs = [
      {
        key: 'computer_vision',
        title: 'Computer Vision & Edge AI',
        skills: state.resume.skills.computer_vision
      },
      {
        key: 'genai_rag',
        title: 'GenAI, LLMs & Hybrid RAG',
        skills: state.resume.skills.genai_rag
      },
      {
        key: 'backend_cloud',
        title: 'Backend, Cloud & Microservices',
        skills: state.resume.skills.backend_cloud
      },
      {
        key: 'data_automation',
        title: 'Automation & Testing',
        skills: state.resume.skills.data_automation || state.resume.skills.qa_automation || []
      },
      {
        key: 'geospatial_3d',
        title: 'Geospatial AI & 3D Analytics',
        skills: state.resume.skills.geospatial_3d
      }
    ];

    container.innerHTML = domainConfigs.map(domain => `
      <div class="skill-domain-card">
        <div class="skill-domain-header">
          <h3 class="domain-title">${domain.title}</h3>
        </div>
        <div class="skill-tags-wrap">
          ${domain.skills.map(skill => `
            <button type="button" class="skill-tag" data-skill="${skill}" title="Filter projects using ${skill}">
              ${skill}
            </button>
          `).join('')}
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.skill-tag').forEach(btn => {
      btn.addEventListener('click', () => {
        const skill = btn.getAttribute('data-skill');
        if (state.selectedSkill === skill) {
          state.selectedSkill = null;
          btn.classList.remove('active');
          state.searchQuery = '';
          const input = document.getElementById('project-search-input');
          if (input) input.value = '';
          const clearBtn = document.getElementById('search-clear-btn');
          if (clearBtn) clearBtn.style.display = 'none';
        } else {
          container.querySelectorAll('.skill-tag').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          state.selectedSkill = skill;
          state.searchQuery = skill;

          state.activeCategory = 'all';
          document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-category') === 'all');
          });

          const input = document.getElementById('project-search-input');
          if (input) input.value = skill;
          const clearBtn = document.getElementById('search-clear-btn');
          if (clearBtn) clearBtn.style.display = 'block';
        }
        renderProjects();
        window.openCollapsibleSection('projects');
        const projSec = document.getElementById('projects');
        if (projSec) projSec.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  /* ==========================================================================
     4.1 Startup Experience & Engineering Habits
     ========================================================================== */
  function initStartupLearnings() {
    const container = document.getElementById('startup-learnings-container');
    if (!container || !state.startupLearnings) return;

    container.innerHTML = state.startupLearnings.map(item => `
      <div class="startup-card">
        <div>
          <div class="startup-card-top">
            <span class="badge badge-sub">${item.tag}</span>
          </div>
          <h3 class="startup-title">${item.title}</h3>
          <p class="startup-desc">${item.description}</p>
        </div>
      </div>
    `).join('');
  }

  /* ==========================================================================
     5. Category Filters & Project Search
     ========================================================================== */
  function initCategoryFilters() {
    const container = document.getElementById('category-filters-container');
    if (!container) return;

    container.innerHTML = state.categories.map(cat => `
      <button type="button" class="filter-btn ${cat.id === state.activeCategory ? 'active' : ''}" data-category="${cat.id}">
        ${cat.label}
      </button>
    `).join('');

    container.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeCategory = btn.getAttribute('data-category');
        renderProjects();
      });
    });

    const resetBtn = document.getElementById('reset-filter-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.activeCategory = 'all';
        state.searchQuery = '';
        state.selectedSkill = null;
        const input = document.getElementById('project-search-input');
        if (input) input.value = '';
        const clearBtn = document.getElementById('search-clear-btn');
        if (clearBtn) clearBtn.style.display = 'none';
        document.querySelectorAll('.skill-tag').forEach(b => b.classList.remove('active'));

        container.querySelectorAll('.filter-btn').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-category') === 'all');
        });

        renderProjects();
      });
    }
  }

  function initProjectSearch() {
    const input = document.getElementById('project-search-input');
    const clearBtn = document.getElementById('search-clear-btn');
    if (!input) return;

    input.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      if (clearBtn) {
        clearBtn.style.display = state.searchQuery ? 'block' : 'none';
      }
      renderProjects();
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        state.searchQuery = '';
        clearBtn.style.display = 'none';
        renderProjects();
      });
    }
  }

  /* ==========================================================================
     6. Smart Search Tokenizer & Render Projects
     ========================================================================== */
  function extractSearchTokens(rawQuery) {
    if (!rawQuery) return [];
    const normalized = rawQuery.toLowerCase().trim();

    const aliasMap = {
      'groq whisper': ['whisper', 'groq', 'audio', 'speech'],
      'google gemini': ['gemini', 'vlm'],
      'hybrid rag': ['hybrid', 'rag', 'rrf', 'bm25'],
      'structured outputs': ['pydantic', 'schema', 'structured'],
      'llm evaluation': ['evaluation', 'judge', 'eval'],
      'reciprocal rank fusion (rrf)': ['reciprocal', 'rrf', 'bm25', 'fusion'],
      'ctc loss': ['ctc'],
      'resnet-crnn': ['crnn', 'resnet'],
      'yolo11-pose': ['yolo', 'pose'],
      'openvino (fp16)': ['openvino'],
      'insightface / arcface': ['insightface', 'arcface'],
      'contour analysis': ['contour', 'crack'],
      'satellite remote sensing (ndvi / evi)': ['satellite', 'remote sensing', 'ndvi', 'spectral', 'crop'],
      'drone aerial imagery': ['drone', 'aerial', 'crack'],
      'lidar analysis': ['lidar', 'geospatial'],
      'three.js 3d web': ['three.js', '3d', 'room'],
      'open3d / trimesh': ['open3d', 'trimesh', 'mesh', '3d'],
      'esp32 ble iot': ['esp32', 'raspberry pi', 'iot']
    };

    if (aliasMap[normalized]) {
      return aliasMap[normalized];
    }

    return normalized
      .replace(/[()\/,+&._-]/g, ' ')
      .split(/\s+/)
      .filter(token => token.length > 1 && !['1.5', '2.5', 'fp16', 'v11', 'v8'].includes(token));
  }

  function renderProjects() {
    const companyGrid = document.getElementById('company-projects-grid');
    const personalGrid = document.getElementById('personal-projects-grid');
    const companyPart = document.getElementById('company-projects-part');
    const personalPart = document.getElementById('personal-projects-part');
    const partDivider = document.getElementById('projects-part-divider');
    const countText = document.getElementById('results-count-text');
    const resetBtn = document.getElementById('reset-filter-btn');

    if (!companyGrid || !personalGrid) return;

    const queryTokens = extractSearchTokens(state.searchQuery);

    const filterItem = (project) => {
      if (state.activeCategory !== 'all' && project.category !== state.activeCategory) {
        return false;
      }

      if (queryTokens.length > 0) {
        const searchableText = [
          project.title,
          project.shortSummary,
          project.fullDescription,
          project.impact,
          project.typeLabel || '',
          project.companyName || '',
          ...(project.techStack || []),
          ...(project.highlights || []),
          ...(project.innovations || [])
        ].join(' ').toLowerCase();

        const hasTokenMatch = queryTokens.some(token => searchableText.includes(token));
        if (!hasTokenMatch) return false;
      }

      return true;
    };

    const filteredCompany = state.companyProjects.filter(filterItem);
    const filteredPersonal = state.personalProjects.filter(filterItem);
    const totalShown = filteredCompany.length + filteredPersonal.length;

    if (countText) {
      countText.textContent = `Showing ${totalShown} of ${state.projects.length} systems (${filteredCompany.length} Industry & Project-Based · ${filteredPersonal.length} Independent)${state.searchQuery ? ` matching "${state.searchQuery}"` : ''}`;
    }

    if (resetBtn) {
      if (state.activeCategory !== 'all' || state.searchQuery) {
        resetBtn.classList.remove('hidden');
      } else {
        resetBtn.classList.add('hidden');
      }
    }

    if (filteredCompany.length > 0) {
      companyPart.style.display = 'block';
      companyGrid.innerHTML = filteredCompany.map(project => renderCardHTML(project, false)).join('');
    } else {
      if (filteredPersonal.length > 0) {
        companyPart.style.display = 'none';
      } else {
        companyPart.style.display = 'block';
        companyGrid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
            <p style="color: var(--text-muted);">No industry systems matched the active filter.</p>
          </div>
        `;
      }
    }

    if (filteredPersonal.length > 0) {
      personalPart.style.display = 'block';
      personalGrid.innerHTML = filteredPersonal.map(project => renderCardHTML(project, true)).join('');
    } else {
      if (filteredCompany.length > 0) {
        personalPart.style.display = 'none';
      } else {
        personalPart.style.display = 'block';
        personalGrid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
            <p style="color: var(--text-muted);">No independent research projects matched the active filter.</p>
          </div>
        `;
      }
    }

    if (partDivider) {
      partDivider.style.display = (filteredCompany.length > 0 && filteredPersonal.length > 0) ? 'flex' : 'none';
    }

    document.querySelectorAll('.open-project-modal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        openProjectModal(id);
      });
    });
  }

  function renderCardHTML(project, isPersonal) {
    const badgeClass = isPersonal ? 'badge-personal' : 'badge-company';
    const badgeText = project.badge || (isPersonal ? 'Independent' : (project.companyName || 'Industry'));

    return `
      <div class="project-card ${isPersonal ? 'personal-card' : 'company-card'}" data-id="${project.id}">
        <div>
          <div class="project-card-header">
            <div class="project-card-badges">
              <span class="badge ${badgeClass}">${badgeText}</span>
              <span class="badge">${project.categoryLabel || project.category}</span>
            </div>
          </div>

          <h3 class="project-card-title">${project.title}</h3>
          <div class="project-card-impact">${project.impact}</div>

          ${project.image ? `
            <div style="position: relative; width: 100%; height: 150px; border-radius: var(--radius-sm); overflow: hidden; margin-bottom: 0.75rem; border: 1px solid var(--border-subtle); background: var(--bg-canvas);">
              <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover; display: block;" loading="lazy">
            </div>
          ` : ''}

          <p class="project-card-desc">${project.shortSummary}</p>

          ${project.metrics && project.metrics.length > 0 ? `
            <div class="project-metrics-strip">
              ${project.metrics.slice(0, 2).map(m => `
                <div class="metric-item">
                  <span class="metric-val">${m.value}</span>
                  <span class="metric-lbl">${m.label}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <div class="project-tech-badges">
            ${(project.techStack || []).slice(0, 6).map(tech => `
              <span class="tech-chip">${tech}</span>
            `).join('')}
            ${(project.techStack || []).length > 6 ? `<span class="tech-chip">+${project.techStack.length - 6}</span>` : ''}
          </div>
        </div>

        <div class="project-card-footer">
          <button type="button" class="btn btn-sm ${isPersonal ? 'btn-primary' : 'btn-secondary'} open-project-modal-btn" data-id="${project.id}">
            ${isPersonal ? 'Architecture & Code' : 'System Overview'}
          </button>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     7. Project Deep Dive & System Overview Modal
     ========================================================================== */
  function openProjectModal(projectId) {
    const project = state.projects.find(p => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById('project-modal');
    const catBadge = document.getElementById('modal-category-badge');
    const tagBadge = document.getElementById('modal-badge-tag');
    const body = document.getElementById('modal-body-content');
    const isPersonal = project.type === 'personal';

    if (catBadge) catBadge.textContent = project.categoryLabel || project.category;
    if (tagBadge) tagBadge.textContent = project.badge || (isPersonal ? 'Independent Research' : (project.companyName || 'Industry Experience'));

    body.innerHTML = `
      <div>
        <div style="margin-bottom: 0.5rem;">
          <span class="badge ${isPersonal ? 'badge-personal' : 'badge-company'}">
            ${project.typeLabel || (isPersonal ? 'Personal Project · Open Source' : `Production System · ${project.companyName || 'Yourhome'}`)}
          </span>
        </div>
        <h2 class="modal-project-title">${project.title}</h2>
        <p class="modal-project-impact" style="margin-top: 0.35rem;">${project.impact}</p>
      </div>

      ${project.image ? `
        <div style="position: relative; width: 100%; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-subtle); background: #0a0a0d;">
          <img src="${project.image}" alt="${project.title}" style="width: 100%; max-height: 280px; object-fit: contain; display: block; margin: 0 auto;">
        </div>
      ` : ''}

      <div>
        <h4 class="modal-section-title">${isPersonal ? 'Project Overview' : 'System Overview & Engineering Role'}</h4>
        <p style="color: var(--text-secondary); font-size: 0.86rem; line-height: 1.65;">${project.fullDescription}</p>
      </div>

      ${project.highlights && project.highlights.length > 0 ? `
        <div>
          <h4 class="modal-section-title">Key Engineering Highlights</h4>
          <ul class="modal-innovations-list">
            ${project.highlights.map(h => `
              <li>${h.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>
            `).join('')}
          </ul>
        </div>
      ` : ''}

      ${project.architecture ? `
        <div>
          <h4 class="modal-section-title">System Architecture &amp; Pipeline</h4>
          <div class="modal-architecture-box">
            <pre><code>${project.architecture.trim()}</code></pre>
          </div>
        </div>
      ` : ''}

      ${project.metrics && project.metrics.length > 0 ? `
        <div>
          <h4 class="modal-section-title">Validated Benchmarks &amp; Metrics</h4>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 0.65rem;">
            ${project.metrics.map(m => `
              <div style="background: var(--bg-elevated); padding: 0.75rem 0.9rem; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
                <div style="font-size: 1.15rem; font-weight: 600; color: var(--text-primary); font-family: var(--font-mono);">${m.value}</div>
                <div style="font-size: 0.78rem; font-weight: 600; color: var(--text-primary); margin-top: 2px;">${m.label}</div>
                <div style="font-size: 0.72rem; color: var(--text-muted);">${m.sub}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${project.innovations && project.innovations.length > 0 ? `
        <div>
          <h4 class="modal-section-title">Engineering Notes &amp; Key Solutions</h4>
          <ul class="modal-innovations-list">
            ${project.innovations.map(inn => `
              <li>${inn.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>
            `).join('')}
          </ul>
        </div>
      ` : ''}

      ${project.codeSnippet ? `
        <div>
          <h4 class="modal-section-title">Implementation Code Highlight</h4>
          <div class="code-viewer-container">
            <div class="code-viewer-header">
              <span class="code-title">${project.codeSnippet.title}</span>
              <button type="button" class="copy-code-btn" id="modal-copy-code-btn">
                Copy Code
              </button>
            </div>
            <div class="code-block-content">
              <pre><code>${escapeHtml(project.codeSnippet.code.trim())}</code></pre>
            </div>
          </div>
        </div>
      ` : ''}

      <div>
        <h4 class="modal-section-title">Technologies &amp; Libraries</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 0.35rem;">
          ${(project.techStack || []).map(t => `
            <span class="tech-chip">${t}</span>
          `).join('')}
        </div>
      </div>
    `;

    const copyBtn = document.getElementById('modal-copy-code-btn');
    if (copyBtn && project.codeSnippet) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(project.codeSnippet.code);
        showToast('Code snippet copied to clipboard');
      });
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  /* ==========================================================================
     8. Experience Timeline
     ========================================================================== */
  function initExperienceTimeline() {
    const container = document.getElementById('experience-timeline-container');
    if (!container || !state.resume?.experience) return;

    container.innerHTML = state.resume.experience.map((exp, idx) => `
      <div class="timeline-item">
        <div class="timeline-card expanded" data-idx="${idx}">
          <div class="timeline-header" style="cursor: pointer;" title="Click to collapse/expand achievements">
            <div>
              <h3 class="timeline-role">${exp.role}</h3>
              <div class="timeline-company">${exp.company} · <span style="color: var(--text-muted);">${exp.location}</span></div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.65rem;">
              <span class="timeline-period">${exp.period}</span>
              <span class="timeline-toggle-icon" style="color: var(--text-muted); font-size: 0.78rem;">
                <i class="fa-solid fa-chevron-up"></i>
              </span>
            </div>
          </div>
          <ul class="timeline-achievements" style="display: flex;">
            ${exp.achievements.map(ach => `
              <li>${ach.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>
            `).join('')}
          </ul>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.timeline-card').forEach(card => {
      const header = card.querySelector('.timeline-header');
      const list = card.querySelector('.timeline-achievements');
      const icon = card.querySelector('.timeline-toggle-icon i');

      header.addEventListener('click', () => {
        const isClosed = list.style.display === 'none';
        list.style.display = isClosed ? 'flex' : 'none';
        if (icon) icon.className = isClosed ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
        card.classList.toggle('expanded', isClosed);
      });
    });
  }

  /* ==========================================================================
     9. Education & Competitions
     ========================================================================== */
  function initEducation() {
    const container = document.getElementById('education-grid-container');
    if (!container) return;

    const eduItems = state.resume?.education || [];
    const compItems = state.resume?.competitions || [];

    const eduHtml = eduItems.map(edu => `
      <div class="edu-card">
        <div style="margin-bottom: 0.45rem;">
          <span class="badge">Academic Degree</span>
        </div>
        <h3 class="edu-title">${edu.degree}</h3>
        <div class="edu-institution">${edu.institution}</div>
        <div class="edu-period">${edu.period}</div>
        ${edu.coursework ? `
          <div style="font-size: 0.75rem; font-weight: 500; color: var(--text-muted); margin-top: 0.5rem;">Relevant Coursework:</div>
          <div class="coursework-list">
            ${edu.coursework.map(c => `<span class="course-badge">${c}</span>`).join('')}
          </div>
        ` : ''}
      </div>
    `).join('');

    const compHtml = compItems.map(comp => `
      <div class="edu-card">
        <div style="margin-bottom: 0.45rem;">
          <span class="badge badge-personal">${comp.role}</span>
        </div>
        <h3 class="edu-title">${comp.name}</h3>
        <p style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 0.45rem; line-height: 1.55;">${comp.description}</p>
      </div>
    `).join('');

    container.innerHTML = eduHtml + compHtml;
  }

  /* ==========================================================================
     10. Modals Management (Project & Resume)
     ========================================================================== */
  function initModals() {
    const projectModal = document.getElementById('project-modal');
    const projectCloseBtn = document.getElementById('modal-close-btn');
    const resumeModal = document.getElementById('resume-modal');
    const resumeCloseBtn = document.getElementById('resume-modal-close-btn');
    const openResumeBtn = document.getElementById('open-resume-modal-btn');

    function closeModal(modal) {
      if (!modal) return;
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (projectCloseBtn) {
      projectCloseBtn.addEventListener('click', () => closeModal(projectModal));
    }
    if (resumeCloseBtn) {
      resumeCloseBtn.addEventListener('click', () => closeModal(resumeModal));
    }

    [projectModal, resumeModal].forEach(m => {
      if (m) {
        m.addEventListener('click', (e) => {
          if (e.target === m) closeModal(m);
        });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal(projectModal);
        closeModal(resumeModal);
      }
    });

    if (openResumeBtn && resumeModal) {
      openResumeBtn.addEventListener('click', () => {
        renderResumeContent();
        resumeModal.classList.add('active');
        resumeModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    }
  }

  function renderResumeContent() {
    const body = document.getElementById('resume-modal-body');
    if (!body || !state.resume) return;

    const r = state.resume;
    body.innerHTML = `
      <div class="resume-paper">
        <div class="resume-header-block">
          <h2>${r.name}</h2>
          <div class="resume-role">${r.headline || r.title}</div>
          <div class="resume-meta-links">
            <span>${r.contact.phone}</span>
            <span>·</span>
            <span>${r.contact.email}</span>
            <span>·</span>
            <span>linkedin.com/in/kwankhao-sivasomboon</span>
            <span>·</span>
            <span>github.com/${(r.contact.github || '').replace('https://github.com/', '')}</span>
          </div>
        </div>

        <div>
          <h3 style="font-size: 0.82rem; letter-spacing: 0.04em; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.35rem; margin-bottom: 0.6rem; color: var(--text-muted);">
            PROFESSIONAL SUMMARY
          </h3>
          <p style="font-size: 0.86rem; line-height: 1.6; color: var(--text-secondary);">${r.summary}</p>
        </div>

        <div>
          <h3 style="font-size: 0.82rem; letter-spacing: 0.04em; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.35rem; margin-bottom: 0.6rem; color: var(--text-muted);">
            TECHNICAL SKILLS
          </h3>
          <div style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.84rem; color: var(--text-secondary);">
            <div><strong style="color: var(--text-primary);">Programming &amp; Data:</strong> ${(r.skills.programming || []).join(', ')}</div>
            <div><strong style="color: var(--text-primary);">AI/ML &amp; Computer Vision:</strong> ${(r.skills.computer_vision || []).join(', ')}</div>
            <div><strong style="color: var(--text-primary);">GenAI &amp; Retrieval (RAG):</strong> ${(r.skills.genai_rag || []).join(', ')}</div>
            <div><strong style="color: var(--text-primary);">Backend, Cloud &amp; DevOps:</strong> ${(r.skills.backend_cloud || []).join(', ')}</div>
          </div>
        </div>

        <div>
          <h3 style="font-size: 0.82rem; letter-spacing: 0.04em; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.35rem; margin-bottom: 0.6rem; color: var(--text-muted);">
            WORK EXPERIENCE
          </h3>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${(r.experience || []).map(exp => `
              <div>
                <div style="display: flex; justify-content: space-between; font-weight: 600; font-size: 0.88rem; color: var(--text-primary);">
                  <span>${exp.company} — ${exp.role}</span>
                  <span style="color: var(--text-muted); font-family: var(--font-mono); font-size: 0.78rem;">${exp.period}</span>
                </div>
                <ul style="padding-left: 1.15rem; margin-top: 0.4rem; font-size: 0.84rem; color: var(--text-secondary); line-height: 1.6;">
                  ${exp.achievements.map(a => `<li style="margin-bottom: 0.25rem;">${a.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary);">$1</strong>')}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>
        </div>

        ${(r.projects && r.projects.length > 0) ? `
        <div>
          <h3 style="font-size: 0.82rem; letter-spacing: 0.04em; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.35rem; margin-bottom: 0.6rem; color: var(--text-muted);">
            SELECTED PROJECTS
          </h3>
          <div style="display: flex; flex-direction: column; gap: 0.85rem;">
            ${r.projects.map(proj => `
              <div>
                <div style="display: flex; justify-content: space-between; font-weight: 600; font-size: 0.88rem; color: var(--text-primary);">
                  <span>${proj.name}</span>
                  <span style="color: var(--text-muted); font-family: var(--font-mono); font-size: 0.78rem;">${proj.period}</span>
                </div>
                <p style="margin-top: 0.25rem; font-size: 0.84rem; color: var(--text-secondary); line-height: 1.6;">
                  ${proj.bullet}
                </p>
              </div>
            `).join('')}
          </div>
        </div>
        ` : ''}

        ${(r.additional && r.additional.length > 0) ? `
        <div>
          <h3 style="font-size: 0.82rem; letter-spacing: 0.04em; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.35rem; margin-bottom: 0.6rem; color: var(--text-muted);">
            ADDITIONAL
          </h3>
          <ul style="padding-left: 1.15rem; font-size: 0.84rem; color: var(--text-secondary); line-height: 1.6;">
            ${r.additional.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        ` : ''}

        <div>
          <h3 style="font-size: 0.82rem; letter-spacing: 0.04em; border-bottom: 1px solid var(--border-subtle); padding-bottom: 0.35rem; margin-bottom: 0.6rem; color: var(--text-muted);">
            EDUCATION
          </h3>
          ${(r.education || []).map(edu => `
            <div>
              <div style="display: flex; justify-content: space-between; font-weight: 600; font-size: 0.88rem; color: var(--text-primary);">
                <span>${edu.institution}</span>
                <span style="color: var(--text-muted); font-family: var(--font-mono); font-size: 0.78rem;">${edu.period}</span>
              </div>
              <div style="color: var(--text-secondary); font-size: 0.84rem;">${edu.degree}</div>
              <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">Relevant Coursework: ${(edu.coursework || []).join(', ')}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     11. Stat Counters
     ========================================================================== */
  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(c => {
      const target = c.getAttribute('data-target');
      if (target) c.innerText = target;
    });
  }

  /* ==========================================================================
     12. Toast Feedback Notification
     ========================================================================== */
  window.showToast = function(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 200);
    }, 2400);
  };

  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
});
