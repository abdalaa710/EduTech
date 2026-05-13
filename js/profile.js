/* ============================================
   EduTech — Profile Page Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  Auth.requireLogin();
  const user = Auth.getUser();

  // ── User Info ──
  document.getElementById('profileAvatar').textContent  = user.name.charAt(0).toUpperCase();
  document.getElementById('profileName').textContent    = user.name;
  if (user.email) document.getElementById('profileEmail').textContent = user.email;

  const joined = new Date(user.loginTime);
  document.getElementById('profileSince').textContent =
    `Member since ${joined.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;

  // ── Calculate Stats ──
  let totalCompleted = 0, totalLessons = 0, coursesStarted = 0, coursesFinished = 0;

  COURSES.forEach(c => {
    const done = Progress.getCompleted(c.id).length;
    totalCompleted += done;
    totalLessons   += c.totalLessons;
    if (done > 0) coursesStarted++;
    if (done === c.totalLessons) coursesFinished++;
  });

  const overallPct = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;

  document.getElementById('overallPct').textContent    = overallPct + '%';
  document.getElementById('statStarted').textContent   = coursesStarted;
  document.getElementById('statFinished').textContent  = coursesFinished;
  document.getElementById('statLessons').textContent   = totalCompleted;
  document.getElementById('statTotal').textContent     = totalLessons;

  // ── Render Course Progress Cards ──
  const grid = document.getElementById('progressGrid');
  grid.innerHTML = COURSES.map(c => {
    const pct  = Progress.getPercent(c.id, c.totalLessons);
    const done = Progress.getCompleted(c.id).length;
    const statusColor = pct === 100 ? 'var(--success)' : pct > 0 ? 'var(--primary-light)' : 'var(--text-3)';
    const statusText  = pct === 100 ? 'Completed ✅' : pct > 0 ? 'In Progress' : 'Not started';

    return `
    <a class="prog-card" href="course.html?id=${c.id}">
      <div class="prog-card-top">
        <div class="prog-card-icon" style="background:${c.color}22;border:1px solid ${c.color}44">
          <i class="fas ${c.icon}" style="color:${c.color}"></i>
        </div>
        <div>
          <div class="prog-card-title">${c.title}</div>
          <div class="prog-card-cat">${c.category}</div>
        </div>
      </div>
      ${pct > 0 ? `
      <div class="prog-card-bar-row">
        <span style="color:${statusColor}">${statusText}</span>
        <span class="prog-card-pct">${done}/${c.totalLessons} lessons</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" data-w="${pct}"></div></div>
      ` : `<div class="prog-not-started">Not started yet — <span style="color:var(--primary-light)">Start now →</span></div>`}
    </a>`;
  }).join('');

  animateProgressBars();

  // ── Logout ──
  document.getElementById('logoutBtn').addEventListener('click', () => {
    showToast('Logged out. See you soon! 👋', 'info');
    setTimeout(() => Auth.logout(), 700);
  });
});
