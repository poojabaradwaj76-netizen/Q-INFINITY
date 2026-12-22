document.addEventListener('DOMContentLoaded', async () => {
  const localState = window.QStore.load();
  let lessons = window.QStore.DEFAULT_LESSONS;
  let metrics = {
    completedLessons: localState.completedLessons || ['introduction'],
    totalLessons: lessons.length,
    quizAttempts: (localState.quizResults || []).length,
    averageQuizScore: localState.quizResults?.length
      ? Math.round(localState.quizResults.reduce((a, b) => a + b.percentage, 0) / localState.quizResults.length)
      : 0,
    notesCount: (localState.notes || []).length,
    simulationsCount: localState.simulationsCount || 0,
    mentorAnswers: Math.floor((localState.mentorMessages || []).filter((m) => m.role === 'assistant').length),
    correctedMistakes: (localState.quizResults || []).reduce((a, b) => a + (b.correctedMistakes || 0), 0),
    studyMinutes: localState.studyMinutes || 6
  };

  try {
    const [lessonsRes, progressRes] = await Promise.all([
      window.QApi.get('/lessons'),
      window.QApi.get('/progress')
    ]);
    if (Array.isArray(lessonsRes.lessons) && lessonsRes.lessons.length) {
      lessons = lessonsRes.lessons;
    }
    if (progressRes.progress) {
      const p = progressRes.progress;
      metrics = {
        ...metrics,
        completedLessons: Array.from(new Set([...(metrics.completedLessons || []), ...(p.completedLessons || [])])),
        totalLessons: lessons.length,
        quizAttempts: Math.max(metrics.quizAttempts, p.quizAttempts || 0),
        averageQuizScore: p.quizAttempts ? p.averageQuizScore : metrics.averageQuizScore,
        notesCount: Math.max(metrics.notesCount, p.notesCount || 0),
        simulationsCount: Math.max(metrics.simulationsCount, p.simulationsCount || 0),
        mentorAnswers: Math.max(metrics.mentorAnswers, p.mentorAnswers || 0),
        correctedMistakes: Math.max(metrics.correctedMistakes, p.correctedMistakes || 0),
        studyMinutes: Math.max(metrics.studyMinutes, p.studyMinutes || 0)
      };
    }
  } catch {
    // Offline local metrics
  }

  const completedSet = new Set(metrics.completedLessons);
  const pct = lessons.length ? Math.round((completedSet.size / lessons.length) * 100) : 0;

  document.getElementById('progress-percent').textContent = `${pct}%`;
  document.getElementById('progress-caption').textContent = `${completedSet.size} of ${lessons.length} lessons marked complete`;

  const circle = document.getElementById('progress-ring-circle');
  if (circle) {
    const circumference = 2 * Math.PI * 32;
    circle.style.strokeDasharray = String(circumference);
    circle.style.strokeDashoffset = String(circumference - (pct / 100) * circumference);
  }

  document.getElementById('metric-lessons').textContent = `${completedSet.size}/${lessons.length}`;
  document.getElementById('metric-quizzes').textContent = String(metrics.quizAttempts);
  document.getElementById('metric-quiz-avg').textContent = `${metrics.averageQuizScore}%`;
  document.getElementById('metric-notes').textContent = String(metrics.notesCount);
  document.getElementById('metric-simulations').textContent = String(metrics.simulationsCount);
  document.getElementById('metric-mentor').textContent = String(metrics.mentorAnswers);
  document.getElementById('metric-mistakes').textContent = String(metrics.correctedMistakes);
  document.getElementById('metric-study-time').textContent = `${metrics.studyMinutes} min`;

  const lessonListEl = document.getElementById('progress-lesson-list');
  if (lessonListEl) {
    lessonListEl.innerHTML = lessons
      .map((l) => {
        const done = completedSet.has(l.slug);
        return `
          <li class="progress-lesson-item">
            <a href="./lesson.html?slug=${encodeURIComponent(l.slug)}" style="font-weight:500;">${String(l.order).padStart(2, '0')} · ${l.title}</a>
            <span class="pill-badge ${done ? 'success' : ''}">${done ? 'DONE' : 'OPEN'}</span>
          </li>
        `;
      })
      .join('');
  }

  const activityEl = document.getElementById('progress-activity-list');
  if (activityEl) {
    const trail = localState.activityLog || [];
    activityEl.innerHTML = trail.length
      ? trail
          .slice(0, 8)
          .map((item) => `
            <li class="progress-activity-item">
              <span>${item.label}</span>
              <span class="micro-label">${new Date(item.timestamp).toLocaleDateString()}</span>
            </li>
          `)
          .join('')
      : `<li class="helper-caption">Complete lessons, quizzes, or simulations to build your trail.</li>`;
  }
});
