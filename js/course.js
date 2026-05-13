/* ============================================
   EduTech — Course Detail Page Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  Auth.requireLogin();

  const params   = new URLSearchParams(window.location.search);
  const courseId = params.get('id') || 'ai-fundamentals';
  const course   = COURSES.find(c => c.id === courseId) || COURSES[0];

  // ── Render Hero ──
  function renderHero() {
    document.title = `EduTech — ${course.title}`;
    document.getElementById('heroCat').textContent    = course.category;
    document.getElementById('heroTitle').textContent  = course.title;
    document.getElementById('heroDesc').textContent   = course.description;
    document.getElementById('heroTags').innerHTML     = course.tags.map(t => `<span class="tag">${t}</span>`).join('');
    document.getElementById('heroMeta').innerHTML = `
      <div class="hero-meta-item"><i class="fas fa-play-circle"></i>${course.totalLessons} lessons</div>
      <div class="hero-meta-item"><i class="fas fa-clock"></i>${course.duration}</div>
      <div class="hero-meta-item"><i class="fas fa-star" style="color:var(--warning)"></i>${course.rating}</div>
      <div class="hero-meta-item"><i class="fas fa-user"></i>${course.instructor}</div>`;

    const iconWrap = document.getElementById('heroIconWrap');
    iconWrap.style.background = course.color + '22';
    iconWrap.style.border     = `2px solid ${course.color}44`;
    const icon = document.getElementById('heroIcon');
    icon.className  = `fas ${course.icon}`;
    icon.style.color = course.color;

    document.getElementById('heroBtn').href = `lesson.html?course=${course.id}&lesson=${course.lessons[0].id}`;
    document.getElementById('sidebarTitle').textContent = course.title;
  }

  // ── Update Progress UI ──
  function updateProgress() {
    const pct       = Progress.getPercent(course.id, course.totalLessons);
    const completed = Progress.getCompleted(course.id).length;
    document.getElementById('progressPct').textContent      = pct + '%';
    document.getElementById('mainBar').style.width          = pct + '%';
    document.getElementById('sidebarPct').textContent       = pct + '%';
    document.getElementById('sidebarBar').style.width       = pct + '%';
    document.getElementById('progressStats').innerHTML = `
      <div class="p-stat"><i class="fas fa-check-circle"></i>${completed} of ${course.totalLessons} completed</div>
      <div class="p-stat"><i class="fas fa-clock"></i>${course.duration} total</div>
      <div class="p-stat"><i class="fas fa-user"></i>${course.instructor}</div>`;

    const btn = document.getElementById('heroBtn');
    if (pct === 0)        { btn.innerHTML = '<i class="fas fa-play"></i> Start Course'; btn.className = 'btn btn-primary'; }
    else if (pct === 100) { btn.innerHTML = '<i class="fas fa-trophy"></i> Completed!';  btn.className = 'btn btn-teal'; }
    else                  { btn.innerHTML = '<i class="fas fa-arrow-right"></i> Continue'; btn.className = 'btn btn-primary'; }
  }

  // ── Render Sidebar Lessons ──
  function renderSidebar() {
    document.getElementById('lessonList').innerHTML = course.lessons.map((l, i) => {
      const done = Progress.isCompleted(course.id, l.id);
      return `
      <div class="lesson-item" onclick="window.location.href='lesson.html?course=${course.id}&lesson=${l.id}'">
        <div class="lesson-num ${done ? 'done' : ''}">
          ${done ? '<i class="fas fa-check"></i>' : (i + 1)}
        </div>
        <div class="lesson-info">
          <div class="lesson-title-text">${l.title}</div>
          <div class="lesson-dur">${l.duration}</div>
        </div>
      </div>`;
    }).join('');
  }

  renderHero();
  updateProgress();
  renderSidebar();
});
