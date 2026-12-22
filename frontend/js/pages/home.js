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
    // Fallback to local state when offline
  }

  const completedSet = new Set(completedSlugs);
  const nextLesson = lessons.find((l) => !completedSet.has(l.slug)) || lessons[0];

  const recLink = document.getElementById('recommended-next-link');
  const continueBtn = document.getElementById('home-continue-btn');
  const recTitle = document.getElementById('recommended-title');
  const recDesc = document.getElementById('recommended-desc');
  const completedCount = document.getElementById('home-completed-count');

  if (nextLesson) {
    const href = `./lesson.html?slug=${encodeURIComponent(nextLesson.slug)}`;
    if (recLink) recLink.href = href;
    if (continueBtn) continueBtn.href = href;
    if (recTitle) recTitle.textContent = nextLesson.shortTitle || nextLesson.title;
    if (recDesc) recDesc.textContent = nextLesson.summary;
  }

  if (completedCount) {
    completedCount.textContent = `${completedSet.size} LESSONS COMPLETED`;
  }

  document.querySelectorAll('.orbit-node[data-lesson-slug]').forEach((node) => {
    if (completedSet.has(node.dataset.lessonSlug)) {
      node.classList.add('completed');
    }
  });
});
