document.addEventListener('DOMContentLoaded', async () => {
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  let concepts = [];

  try {
    const res = await window.QApi.get('/content/understand');
    if (Array.isArray(res.concepts) && res.concepts.length) {
      concepts = res.concepts;
    }
  } catch {
    concepts = [
      {
        id: 'superposition',
        title: 'Superposition',
        subtitle: 'Coherent linear combination of |0⟩ and |1⟩ with wave-like probability amplitudes.',
        labPreset: { qubits: 1, gates: [{ gate: 'H', target: 0 }] },
        lenses: {
          simple: {
            heading: 'THE SHORT VERSION',
            body: 'A qubit in superposition holds a coherent blend of |0⟩ and |1⟩ with probability amplitudes until measurement.',
            takeaway: 'Amplitudes carry both magnitude and phase, enabling interference.'
          }
        }
      }
    ];
  }

  const CONCEPT_MODULE_MAP = {
    qubit: '22QI201',
    superposition: '22QI201',
    entanglement: '22QI201',
    'quantum-gates': '22QI301',
    measurement: '22QI301',
    'quantum-circuits': '22QI301'
  };

  let resourcesData = { moduleNotes: [], sourceLinks: [], playlists: [] };
  try {
    const rRes = await window.QApi.get('/content/resources');
    resourcesData = {
      moduleNotes: Array.isArray(rRes.moduleNotes) ? rRes.moduleNotes : [],
      sourceLinks: Array.isArray(rRes.sourceLinks) ? rRes.sourceLinks : [],
      playlists: Array.isArray(rRes.playlists) ? rRes.playlists : []
    };
  } catch {
    // Non-blocking fallback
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

  const params = new URLSearchParams(window.location.search);
  const requestedConcept = params.get('concept');
  const requestedLens = params.get('lens');
  const validLenses = new Set(['simple', 'detailed', 'analogy', 'stepByStep', 'examples', 'resources']);

  let activeConceptId = concepts.some((c) => c.id === requestedConcept) ? requestedConcept : concepts[0].id;
  let activeLens = validLenses.has(requestedLens) ? requestedLens : 'simple';

  const listEl = document.getElementById('understand-concept-list');
  const titleEl = document.getElementById('understand-title');
  const subtitleEl = document.getElementById('understand-subtitle');
  const headingEl = document.getElementById('understand-lens-heading');
  const contentEl = document.getElementById('understand-lens-content');
  const tabsEl = document.getElementById('understand-lens-tabs');
  const labHeaderBtn = document.getElementById('understand-lab-btn');
  const mentorHeaderBtn = document.getElementById('understand-mentor-btn');
  const labFooterBtn = document.getElementById('understand-footer-lab-link');
  const mentorFooterBtn = document.getElementById('understand-footer-mentor-link');

  function renderSimple(lens) {
    const body = `<p class="u-lead-copy">${esc(lens.body || '')}</p>`;
    const takeaway = lens.takeaway
      ? `<div class="u-callout">
           <div class="micro-label">KEY TAKEAWAY</div>
           <p>${esc(lens.takeaway)}</p>
         </div>`
      : '';
    return body + takeaway;
  }

  function renderDetailed(lens) {
    const paragraphs = String(lens.explanation || lens.body || '')
      .split(/\n{2,}/)
      .filter(Boolean)
      .map((p) => `<p class="u-para">${esc(p)}</p>`)
      .join('');

    const explanationBlock = `
      <div class="u-section">
        <div class="u-section-title">1. Detailed Explanation</div>
        ${paragraphs}
      </div>`;

    const formulasBlock = Array.isArray(lens.formulas) && lens.formulas.length
      ? `<div class="u-section">
           <div class="u-section-title">2. Key Formulas &amp; Notation</div>
           <div class="u-formula-grid">
             ${lens.formulas
               .map(
                 (f) => `
                 <div class="u-formula-card">
                   <div class="u-formula-label">${esc(f.label)}</div>
                   <div class="u-formula-expr">${esc(f.expr)}</div>
                   <div class="u-formula-meaning">${esc(f.meaning)}</div>
                 </div>`
               )
               .join('')}
           </div>
         </div>`
      : '';

    const featuresBlock = Array.isArray(lens.features) && lens.features.length
      ? `<div class="u-section">
           <div class="u-section-title">3. Core Features &amp; Properties</div>
           <ul class="u-feature-list">
             ${lens.features.map((feat) => `<li>${esc(feat)}</li>`).join('')}
           </ul>
         </div>`
      : '';

    const ex = lens.workedExample;
    const exampleBlock = ex
      ? `<div class="u-section">
           <div class="u-section-title">4. ${esc(ex.title || 'Worked Example')}</div>
           <div class="u-example-box">
             <div class="u-example-problem"><strong>Problem:</strong> ${esc(ex.problem)}</div>
             <ol class="u-example-steps">
               ${(ex.steps || []).map((st) => `<li>${esc(st)}</li>`).join('')}
             </ol>
             <div class="u-example-result"><strong>Final Answer:</strong> ${esc(ex.result)}</div>
           </div>
         </div>`
      : '';

    return explanationBlock + formulasBlock + featuresBlock + exampleBlock;
  }

  function renderAnalogy(lens) {
    const storyParas = String(lens.story || lens.body || '')
      .split(/\n{2,}/)
      .filter(Boolean)
      .map((p) => `<p class="u-para">${esc(p)}</p>`)
      .join('');

    const mappingTable = Array.isArray(lens.mapping) && lens.mapping.length
      ? `<div class="u-section">
           <div class="u-section-title">Side-by-Side Mapping</div>
           <div class="u-table-wrap">
             <table class="u-mapping-table">
               <thead>
                 <tr>
                   <th>Everyday World</th>
                   <th>Quantum World</th>
                 </tr>
               </thead>
               <tbody>
                 ${lens.mapping
                   .map(
                     (row) => `
                     <tr>
                       <td>${esc(row.real)}</td>
                       <td>${esc(row.quantum)}</td>
                     </tr>`
                   )
                   .join('')}
               </tbody>
             </table>
           </div>
         </div>`
      : '';

    const limitBox = lens.limit
      ? `<div class="u-callout u-callout-warn">
           <div class="micro-label">AVOID THIS MISCONCEPTION</div>
           <p>${esc(lens.limit)}</p>
         </div>`
      : '';

    return `
      <div class="u-section">
        ${lens.title ? `<h3 class="u-analogy-title">${esc(lens.title)}</h3>` : ''}
        ${storyParas}
      </div>
      ${mappingTable}
      ${limitBox}
    `;
  }

  function renderStepByStep(lens) {
    const steps = Array.isArray(lens.steps) ? lens.steps : [];
    return `
      <ol class="u-step-cards">
        ${steps
          .map((s, i) => {
            if (typeof s === 'string') {
              return `<li class="u-step-card"><span class="u-step-num">${i + 1}</span><div><p>${esc(s)}</p></div></li>`;
            }
            return `
              <li class="u-step-card">
                <span class="u-step-num">${i + 1}</span>
                <div class="u-step-body">
                  <div class="u-step-title">${esc(s.title)}</div>
                  <p class="u-step-detail">${esc(s.detail)}</p>
                  ${s.state ? `<div class="u-step-state">${esc(s.state)}</div>` : ''}
                </div>
              </li>`;
          })
          .join('')}
      </ol>`;
  }

  function renderExamples(lens) {
    const items = Array.isArray(lens.items) ? lens.items : [];
    if (!items.length && Array.isArray(lens.steps)) {
      return `<ul class="u-feature-list">${lens.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`;
    }
    return `
      <div class="u-qa-list">
        ${items
          .map(
            (item, idx) => `
            <details class="u-qa-card" ${idx === 0 ? 'open' : ''}>
              <summary class="u-qa-summary">
                <span class="u-marks-badge">${esc(item.marks || 'PRACTICE')}</span>
                <span class="u-qa-q">${esc(item.q)}</span>
              </summary>
              <div class="u-qa-answer">
                <strong>Answer:</strong> ${esc(item.a)}
              </div>
            </details>`
          )
          .join('')}
      </div>`;
  }

  function renderResources(concept) {
    const moduleCode = CONCEPT_MODULE_MAP[concept.id] || '22QI101';
    const note =
      resourcesData.moduleNotes.find((m) => m.code === moduleCode) ||
      resourcesData.moduleNotes[0] ||
      null;
    const sources = note?.sources || [];
    const generalLinks = resourcesData.sourceLinks.slice(0, 3);
    const playlistMatch =
      resourcesData.playlists.find((p) =>
        p.topics?.some((t) => concept.title.toLowerCase().includes(t.toLowerCase().split(' ')[0]))
      ) || resourcesData.playlists[0];

    const pdfHtml = note
      ? `<div class="u-resource-card u-resource-pdf">
           <div class="u-resource-top">
             <span class="u-marks-badge">${esc(note.code)} · ${esc(note.moduleNumber)}</span>
             <span class="micro-label">${esc(note.level)} · ${esc(note.hours)}</span>
           </div>
           <div class="u-step-title">${esc(note.title)}</div>
           <p class="u-step-detail"><strong>Syllabus:</strong> ${esc(note.syllabus)}</p>
           <div class="u-resource-actions">
             <a href="./pdf-notes.html?module=${encodeURIComponent(note.code)}" class="btn btn-secondary btn-sm">Preview module</a>
             <a href="/api/content/notes-pdf/${encodeURIComponent(note.code)}" class="btn btn-primary-pill btn-sm" download>Download PDF ↓</a>
           </div>
         </div>`
      : `<p class="helper-caption">Open Module PDFs to browse all downloadable notes.</p>`;

    const linksHtml = (sources.length ? sources : generalLinks.map((g) => ({ label: g.title, url: g.url })))
      .map(
        (s) => `
          <a href="${safeUrl(s.url)}" target="_blank" rel="noopener noreferrer" class="u-resource-link-item">
            <span>${esc(s.label)}</span>
            <span aria-hidden="true">↗</span>
          </a>`
      )
      .join('');

    const playlistHtml = playlistMatch
      ? `<div class="u-resource-card">
           <div class="u-resource-top">
             <span class="micro-label">RECOMMENDED VIDEO PLAYLIST</span>
             <span class="pill-badge">${esc(playlistMatch.level)}</span>
           </div>
           <div class="u-step-title">${esc(playlistMatch.title)}</div>
           <p class="u-step-detail">${esc(playlistMatch.description)}</p>
           <div class="u-resource-actions">
             <a href="./playlists.html" class="btn btn-secondary btn-sm">All Video Playlists →</a>
             <a href="${safeUrl(playlistMatch.url)}" target="_blank" rel="noopener noreferrer" class="inline-link">Watch on YouTube ↗</a>
           </div>
         </div>`
      : '';

    return `
      <div class="u-section">
        <div class="u-section-title">1. Downloadable Module PDF Notes</div>
        ${pdfHtml}
        <a href="./pdf-notes.html" class="inline-link">Browse all Module PDFs →</a>
      </div>
      <div class="u-section">
        <div class="u-section-title">2. Reference Resource Links</div>
        <div class="u-resource-links-grid">${linksHtml}</div>
        <a href="./resources.html" class="inline-link">Browse all Resource Links →</a>
      </div>
      ${
        playlistHtml
          ? `<div class="u-section">
               <div class="u-section-title">3. Video Course &amp; Playlist</div>
               ${playlistHtml}
             </div>`
          : ''
      }
    `;
  }

  function render() {
    const concept = concepts.find((c) => c.id === activeConceptId) || concepts[0];
    const lensData = concept.lenses[activeLens] || concept.lenses.simple;

    titleEl.textContent = concept.title;
    if (subtitleEl) subtitleEl.textContent = concept.subtitle || '';
    headingEl.textContent = activeLens === 'resources' ? 'PDF NOTES · RESOURCE LINKS · VIDEO PLAYLIST' : lensData.heading || '';

    const labHref = concept.labPreset
      ? `./lab.html?circuit=${encodeURIComponent(JSON.stringify(concept.labPreset))}&guide=${encodeURIComponent(concept.id)}`
      : './lab.html';
    const mentorHref = `./mentor.html?mode=${encodeURIComponent(activeLens === 'examples' ? 'exam' : activeLens === 'detailed' ? 'advanced' : 'beginner')}&topic=${encodeURIComponent(concept.title)}`;

    if (labHeaderBtn) labHeaderBtn.href = labHref;
    if (labFooterBtn) labFooterBtn.href = labHref;
    if (mentorHeaderBtn) mentorHeaderBtn.href = mentorHref;
    if (mentorFooterBtn) mentorFooterBtn.href = mentorHref;

    if (activeLens === 'detailed') {
      contentEl.innerHTML = renderDetailed(lensData);
    } else if (activeLens === 'analogy') {
      contentEl.innerHTML = renderAnalogy(lensData);
    } else if (activeLens === 'stepByStep') {
      contentEl.innerHTML = renderStepByStep(lensData);
    } else if (activeLens === 'examples') {
      contentEl.innerHTML = renderExamples(lensData);
    } else if (activeLens === 'resources') {
      contentEl.innerHTML = renderResources(concept);
    } else {
      contentEl.innerHTML = renderSimple(lensData);
    }

    listEl.innerHTML = concepts
      .map(
        (c) => `
        <button type="button" class="understand-item-btn ${c.id === activeConceptId ? 'active' : ''}" data-understand-id="${esc(c.id)}">
          <span>${esc(c.title)}</span>
          <span aria-hidden="true">→</span>
        </button>`
      )
      .join('');

    listEl.querySelectorAll('[data-understand-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeConceptId = btn.dataset.understandId;
        render();
      });
    });

    tabsEl.querySelectorAll('[data-lens]').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.lens === activeLens);
    });
  }

  tabsEl?.querySelectorAll('[data-lens]').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeLens = tab.dataset.lens;
      render();
    });
  });

  render();
});
