document.addEventListener('DOMContentLoaded', async () => {
  const moduleGrid = document.getElementById('module-notes-grid');
  const pdfCountBadge = document.getElementById('pdf-count-badge');
  const filterWrap = document.getElementById('pdf-level-filters');

  const modal = document.getElementById('note-preview-modal');
  const modalCode = document.getElementById('preview-modal-code');
  const modalTitle = document.getElementById('preview-modal-title');
  const modalBody = document.getElementById('preview-modal-body');
  const modalPdfLink = document.getElementById('preview-modal-pdf-link');

  let moduleNotes = [];
  let activeLevel = 'all';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function safeUrl(raw) {
    try {
      const u = new URL(raw);
      if (u.protocol === 'https:' || u.protocol === 'http:') return u.toString();
    } catch {
      // Invalid URL
    }
    return '#';
  }

  function openPreview(note) {
    if (!modal || !note) return;
    modalCode.textContent = `${note.code} · ${note.moduleNumber} · ${note.hours.toUpperCase()} · ${note.level.toUpperCase()}`;
    modalTitle.textContent = note.title;
    modalPdfLink.href = `/api/content/notes-pdf/${encodeURIComponent(note.code)}`;

    const formulasHtml = (note.keyFormulas || []).map((f) => escapeHtml(f)).join('\n');
    const circuitHtml = (note.circuitDiagram || []).map((l) => escapeHtml(l)).join('\n');
    const sectionsHtml = (note.sections || [])
      .map(
        (sec) => `
          <div>
            <div class="preview-section-title">${escapeHtml(sec.heading)}</div>
            <ul class="preview-list">
              ${(sec.points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
            </ul>
          </div>
        `
      )
      .join('');
    const examHtml = (note.examQuestions || []).map((q) => `<li>${escapeHtml(q)}</li>`).join('');
    const srcHtml = (note.sources || [])
      .map(
        (s) =>
          `<a href="${safeUrl(s.url)}" target="_blank" rel="noopener noreferrer" class="module-source-link">${escapeHtml(s.label)} ↗</a>`
      )
      .join('');

    modalBody.innerHTML = `
      <div class="preview-box">
        <div class="micro-label" style="margin-bottom:4px;">SYLLABUS</div>
        <div>${escapeHtml(note.syllabus)}</div>
      </div>
      <div class="preview-box">
        <div class="micro-label" style="margin-bottom:6px;">KEY FORMULAS &amp; IDENTITIES</div>
        <div class="preview-mono">${formulasHtml}</div>
      </div>
      ${
        circuitHtml
          ? `<div class="preview-box">
               <div class="micro-label" style="margin-bottom:6px;">CIRCUIT SCHEMATIC</div>
               <div class="preview-mono">${circuitHtml}</div>
             </div>`
          : ''
      }
      ${sectionsHtml}
      <div class="preview-box">
        <div class="preview-section-title">Important Exam &amp; Practice Questions</div>
        <ul class="preview-list">${examHtml}</ul>
      </div>
      <div>
        <div class="micro-label" style="margin-bottom:6px;">OFFICIAL SOURCE LINKS</div>
        <div class="module-source-row">${srcHtml}</div>
      </div>
    `;
    modal.classList.remove('hidden');
  }

  function closePreview() {
    modal?.classList.add('hidden');
  }

  document.getElementById('preview-modal-close')?.addEventListener('click', closePreview);
  document.getElementById('preview-modal-close-btn')?.addEventListener('click', closePreview);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closePreview();
  });

  function render() {
    if (!moduleGrid) return;
    const notes = moduleNotes.filter((item) => activeLevel === 'all' || item.level === activeLevel);
    if (pdfCountBadge) {
      pdfCountBadge.textContent = `${notes.length} PDF MODULE${notes.length === 1 ? '' : 'S'}`;
    }

    moduleGrid.innerHTML = notes.length
      ? notes
          .map(
            (n) => `
              <article class="card module-note-card">
                <div style="display:flex;flex-direction:column;gap:10px;">
                  <div class="module-note-head">
                    <span class="module-code-tag">${escapeHtml(n.code)} · ${escapeHtml(n.moduleNumber)}</span>
                    <span class="micro-label">${escapeHtml(n.level)} · ${escapeHtml(n.hours)}</span>
                  </div>
                  <h3 class="module-note-title">${escapeHtml(n.title)}</h3>
                  <p class="module-note-syllabus"><strong>Syllabus:</strong> ${escapeHtml(n.syllabus)}</p>
                  <div class="module-source-row">
                    ${(n.sources || [])
                      .map(
                        (s) =>
                          `<a href="${safeUrl(s.url)}" target="_blank" rel="noopener noreferrer" class="module-source-link">${escapeHtml(s.label)} ↗</a>`
                      )
                      .join('')}
                  </div>
                </div>
                <div class="module-note-actions">
                  <button type="button" class="btn btn-secondary btn-sm" data-preview-code="${escapeHtml(n.code)}">
                    Read notes
                  </button>
                  <a href="/api/content/notes-pdf/${encodeURIComponent(n.code)}" class="btn btn-primary-pill btn-sm" download>
                    Download PDF ↓
                  </a>
                </div>
              </article>
            `
          )
          .join('')
      : `<p class="helper-caption">No module notes match this level filter.</p>`;

    moduleGrid.querySelectorAll('[data-preview-code]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = moduleNotes.find((m) => m.code === btn.dataset.previewCode);
        openPreview(found);
      });
    });
  }

  filterWrap?.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLevel = btn.dataset.filter;
      filterWrap.querySelectorAll('[data-filter]').forEach((b) => {
        b.classList.toggle('active', b.dataset.filter === activeLevel);
      });
      render();
    });
  });

  try {
    const res = await window.QApi.get('/content/resources');
    moduleNotes = Array.isArray(res.moduleNotes) ? res.moduleNotes : [];
  } catch {
    window.QToast('Unable to load module PDFs right now.');
  }

  render();

  const codeParam = new URLSearchParams(window.location.search).get('module');
  if (codeParam) {
    const match = moduleNotes.find((m) => m.code.toUpperCase() === codeParam.toUpperCase());
    if (match) openPreview(match);
  }
});
