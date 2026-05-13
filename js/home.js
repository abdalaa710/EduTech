/* ============================================
   EduTech — Home Page Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  Auth.requireLogin();

  // ── Header search ──
  const searchInput = document.getElementById('headerSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => renderCourses(searchInput.value.trim().toLowerCase()));
  }

  // ── Render course cards ──
  function renderCourses(query = '') {
    const grid = document.getElementById('coursesGrid');
    if (!grid) return;
    let list = COURSES;
    if (query) {
      list = list.filter(c =>
        c.title.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query) ||
        c.tags.some(t => t.toLowerCase().includes(query))
      );
    }

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-2)">
        <i class="fas fa-search" style="font-size:2rem;margin-bottom:1rem;display:block;color:var(--text-3)"></i>
        No courses found for "<b>${query}</b>"</div>`;
      return;
    }

    grid.innerHTML = list.map((c, i) => {
      const pct       = Progress.getPercent(c.id, c.totalLessons);
      const hasProgress = pct > 0;
      const btnLabel  = pct === 0 ? 'Start Course' : (pct === 100 ? 'Review' : 'Continue');
      const btnIcon   = pct === 0 ? 'fa-play' : (pct === 100 ? 'fa-redo' : 'fa-arrow-right');

      return `
      <a class="course-card" href="course.html?id=${c.id}" style="animation-delay:${i * 0.06}s">
        <div class="card-banner" style="background:linear-gradient(135deg,${c.color}cc,${c.color}44)">
          <i class="fas ${c.icon} card-banner-icon"></i>
        </div>
        <div class="card-body">
          <div class="card-cat">${c.category}</div>
          <div class="card-title">${c.title}</div>
          <div class="card-desc">${c.description}</div>
          <div class="card-meta">
            <span><i class="fas fa-play-circle"></i>${c.totalLessons} lessons</span>
            <span><i class="fas fa-clock"></i>${c.duration}</span>
          </div>
          ${hasProgress ? `
          <div class="card-progress-wrap">
            <div class="card-progress-label"><span>Progress</span><span>${pct}%</span></div>
            <div class="progress-bar"><div class="progress-fill" data-w="${pct}"></div></div>
          </div>` : ''}
          <div class="card-footer">
            <div class="card-rating"><i class="fas fa-star"></i>${c.rating}</div>
            <span class="card-start-btn">
              <i class="fas ${btnIcon}"></i> ${btnLabel}
            </span>
          </div>
        </div>
      </a>`;
    }).join('');

    animateProgressBars();
  }

  renderCourses();
});
