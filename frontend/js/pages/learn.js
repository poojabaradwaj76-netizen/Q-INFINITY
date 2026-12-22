document.addEventListener('DOMContentLoaded', async () => {
  const state = window.QStore.load();
  let lessons = window.QStore.DEFAULT_LESSONS;
  let completedSlugs = state.completedLessons || ['introduction'];

  try {
    const [lessonsRes, progressRes] = await Promise.all([
      window.QApi.get('/lessons'),
      window.QApi.get('/progress')
    ]);
    if (Array.isArray(lessonsRes.lessons) && lessonsRes.lessons.length) {
      lessons = lessonsRes.lessons;
    }
    if (progressRes.progress && Array.isArray(progressRes.progress.completedLessons)) {
      completedSlugs = progressRes.progress.completedLessons;
      window.QStore.update((s) => {
        s.completedLessons = completedSlugs;
      });
    }
  } catch {
    // Use local curriculum
  }

  const completedSet = new Set(completedSlugs);
  const completedNumEl = document.getElementById('learn-completed-num');
  const totalLabelEl = document.getElementById('learn-total-label');
  const progressFillEl = document.getElementById('learn-progress-fill');
  const listEl = document.getElementById('lessons-list');

  const pct = lessons.length ? Math.round((completedSet.size / lessons.length) * 100) : 0;
  if (completedNumEl) completedNumEl.textContent = String(completedSet.size);
  if (totalLabelEl) totalLabelEl.textContent = `of ${lessons.length} lessons complete`;
  if (progressFillEl) progressFillEl.style.width = `${pct}%`;

  if (!listEl) return;

  listEl.innerHTML = lessons
    .map((lesson) => {
      const done = completedSet.has(lesson.slug);
      const badge = done ? '✓' : String(lesson.order).padStart(2, '0');
      const ctaLabel = done ? 'REVIEW' : 'START LESSON';

      return `
        <a href="./lesson.html?slug=${encodeURIComponent(lesson.slug)}" class="lesson-row">
          <div class="lesson-row-left">
            <span class="lesson-badge-num ${done ? 'completed' : ''}">${badge}</span>
            <div class="lesson-row-meta">
              <div class="micro-label">${lesson.category.toUpperCase()} · ${lesson.durationMin} MIN · VIDEO · AUDIO · DIAGRAM · CIRCUIT</div>
              <div class="lesson-row-title">${lesson.title}</div>
              <div class="lesson-row-desc">${lesson.summary}</div>
            </div>
          </div>
          <span class="lesson-row-cta">${ctaLabel} <span aria-hidden="true">→</span></span>
        </a>
      `;
    })
    .join('');
});
