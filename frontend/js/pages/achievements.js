document.addEventListener('DOMContentLoaded', async () => {
  const state = window.QStore.load();
  let completedLessons = state.completedLessons || ['introduction'];
  let notesCount = (state.notes || []).length;
  let simCount = state.simulationsCount || 0;
  let quizCount = (state.quizResults || []).length;

  try {
    const res = await window.QApi.get('/progress');
    if (res.progress) {
      completedLessons = Array.from(new Set([...completedLessons, ...(res.progress.completedLessons || [])]));
      notesCount = Math.max(notesCount, res.progress.notesCount || 0);
      simCount = Math.max(simCount, res.progress.simulationsCount || 0);
      quizCount = Math.max(quizCount, res.progress.quizAttempts || 0);
    }
  } catch {
    // Local fallback
  }

  const milestones = [
    {
      title: 'First steps',
      desc: 'Complete your first quantum lesson',
      earned: completedLessons.length >= 1
    },
    {
      title: 'Curious mind',
      desc: 'Save your first field note or take a quiz',
      earned: notesCount >= 1 || quizCount >= 1
    },
    {
      title: 'Circuit builder',
      desc: 'Run a simulation in Quantum Lab',
      earned: simCount >= 1
    },
    {
      title: 'Superposition scholar',
      desc: 'Complete 5 lessons in the beginner path',
      earned: completedLessons.length >= 5
    },
    {
      title: 'Quiz finisher',
      desc: 'Complete at least one Practice knowledge check',
      earned: quizCount >= 1
    },
    {
      title: 'Quantum explorer',
      desc: 'Complete all 10 lessons in the course',
      earned: completedLessons.length >= 10
    }
  ];

  const gridEl = document.getElementById('achievements-grid');
  if (gridEl) {
    gridEl.innerHTML = milestones
      .map((m) => `
        <article class="card achievement-card ${m.earned ? 'earned' : ''}">
          <div style="display:flex; width:100%; justify-content:space-between; align-items:center;">
            <div class="icon-box" aria-hidden="true">${m.earned ? '🏅' : '🔒'}</div>
            <span class="pill-badge ${m.earned ? 'success' : ''}">${m.earned ? 'EARNED' : 'LOCKED'}</span>
          </div>
          <h2 class="achievement-title">${m.title}</h2>
          <p class="achievement-desc">${m.desc}</p>
        </article>
      `)
      .join('');
  }

  const certText = document.getElementById('certificate-status-text');
  const certBtn = document.getElementById('download-certificate-btn');
  if (completedLessons.length >= 10) {
    if (certText) {
      certText.textContent = `Congratulations ${state.displayName}! All 10 lessons are complete and your certificate is unlocked.`;
    }
    certBtn?.classList.remove('hidden');
    certBtn?.addEventListener('click', () => {
      window.QToast(`Certificate awarded to ${state.displayName} — Q-INFINITY Quantum Foundations`);
    });
  } else if (certText) {
    certText.textContent = `${completedLessons.length} of 10 lessons complete. Finish the course to unlock the completion certificate.`;
  }
});
