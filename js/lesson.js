/* ============================================
   EduTech — Lesson Page Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  Auth.requireLogin();

  const params   = new URLSearchParams(window.location.search);
  const courseId = params.get('course') || 'ai-fundamentals';
  const lessonId = params.get('lesson');
  const course   = COURSES.find(c => c.id === courseId) || COURSES[0];
  let currentIdx = course.lessons.findIndex(l => l.id === lessonId);
  if (currentIdx < 0) currentIdx = 0;

  function lesson() { return course.lessons[currentIdx]; }

  function render() {
    const l      = lesson();
    const isDone = Progress.isCompleted(course.id, l.id);

    document.title = `EduTech — ${l.title}`;

    // Sidebar course title
    const sct = document.getElementById('sidebarCourseTitle');
    if (sct) sct.textContent = course.title;

    // Video
    document.getElementById('videoFrame').src =
      `https://www.youtube.com/embed/${l.videoId}?rel=0&modestbranding=1`;

    // Breadcrumb & meta
    document.getElementById('breadCourse').textContent = course.title;
    document.getElementById('breadCourse').href        = `course.html?id=${course.id}`;
    document.getElementById('breadLesson').textContent = l.title;
    document.getElementById('lessonTitle').textContent = l.title;
    document.getElementById('lessonDur').textContent   = l.duration;
    document.getElementById('lessonInstructor').textContent = course.instructor;
    document.getElementById('lessonCounter').textContent    =
      `Lesson ${currentIdx + 1} / ${course.lessons.length}`;

    // Done badge
    const badge = document.getElementById('doneBadge');
    badge.classList.toggle('show', isDone);

    // Mark button
    const markBtn = document.getElementById('markBtn');
    markBtn.innerHTML   = isDone
      ? '<i class="fas fa-check-circle"></i> Completed'
      : '<i class="fas fa-check"></i> Mark Done';
    markBtn.className   = `nav-btn mark${isDone ? ' done' : ''}`;

    // Nav buttons
    document.getElementById('prevBtn').disabled = currentIdx === 0;
    document.getElementById('nextBtn').disabled = currentIdx === course.lessons.length - 1;

    // Sidebar
    renderSidebar();
  }

  function renderSidebar() {
    const el = document.getElementById('lessonList');
    if (!el) return;
    el.innerHTML = course.lessons.map((l, i) => {
      const done    = Progress.isCompleted(course.id, l.id);
      const current = i === currentIdx;
      return `
      <div class="lesson-item ${current ? 'active' : ''}" onclick="jumpTo(${i})">
        <div class="lesson-num ${done ? 'done' : current ? 'current' : ''}">
          ${done ? '<i class="fas fa-check"></i>' : (i + 1)}
        </div>
        <div class="lesson-info">
          <div class="lesson-title-text">${l.title}</div>
          <div class="lesson-dur">${l.duration}</div>
        </div>
      </div>`;
    }).join('');
  }

  window.markDone = function () {
    const l = lesson();
    if (!Progress.isCompleted(course.id, l.id)) {
      Progress.markComplete(course.id, l.id);
      showToast('Lesson marked as complete! ✅', 'success');
      if (currentIdx < course.lessons.length - 1)
        setTimeout(() => goLesson(1), 800);
    }
    render();
  };

  window.goLesson = function (dir) {
    const next = currentIdx + dir;
    if (next < 0 || next >= course.lessons.length) return;
    currentIdx = next;
    history.pushState({}, '', `?course=${course.id}&lesson=${course.lessons[currentIdx].id}`);
    render();
    window.scrollTo(0, 0);
  };

  window.jumpTo = function (i) {
    currentIdx = i;
    history.pushState({}, '', `?course=${course.id}&lesson=${course.lessons[currentIdx].id}`);
    render();
  };

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight') goLesson(1);
    if (e.key === 'ArrowLeft')  goLesson(-1);
    if (e.key === 'Enter')      markDone();
  });

  render();
});
