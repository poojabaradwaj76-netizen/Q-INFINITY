import PDFDocument from 'pdfkit';

function toPdfSafe(text) {
  return String(text || '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2192/g, '->')
    .replace(/\u2194/g, '<->')
    .replace(/\u27E9/g, '>')
    .replace(/\u27E8/g, '<')
    .replace(/\u221A/g, 'sqrt')
    .replace(/\u03B1/g, 'alpha')
    .replace(/\u03B2/g, 'beta')
    .replace(/\u03B8/g, 'theta')
    .replace(/\u03C6/g, 'phi')
    .replace(/\u03C0/g, 'pi')
    .replace(/\u03C8/g, 'psi')
    .replace(/\u2297/g, ' tensor ')
    .replace(/[^\x20-\x7E\n]/g, '');
}

export function streamModuleNotePdf(res, note) {
  const fileName = `Q-INFINITY_${note.code}_${note.title.replace(/[^a-zA-Z0-9]+/g, '_')}.pdf`;
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);

  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 48, bottom: 52, left: 48, right: 48 },
    info: {
      Title: `${note.code} - ${note.title}`,
      Author: 'Q-INFINITY Quantum Learning Platform',
      Subject: `${note.moduleNumber} Study Notes`
    }
  });

  doc.pipe(res);

  const pageW = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const left = doc.page.margins.left;

  // Header Banner (Dark Blue university study-note header)
  doc.rect(left, 44, pageW, 74).fill('#071a3a');
  doc.fillColor('#93c5fd').font('Helvetica-Bold').fontSize(9)
    .text(`Q-INFINITY  |  QUANTUM COMPUTING STUDY NOTES  |  ${note.code}`, left + 16, 56);
  doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(17)
    .text(toPdfSafe(`${note.moduleNumber}: ${note.title}`), left + 16, 72, { width: pageW - 32 });
  doc.fillColor('#cfe2ff').font('Helvetica').fontSize(9)
    .text(
      toPdfSafe(`Level: ${note.level.toUpperCase()}   |   Duration: ${note.hours}   |   Topic: ${note.topic}   |   ${note.credits}`),
      left + 16,
      100
    );

  doc.y = 134;

  // Syllabus Box
  doc.rect(left, doc.y, pageW, 50).fillAndStroke('#eef4ff', '#9ab8e8');
  const sylY = doc.y;
  doc.fillColor('#0b2450').font('Helvetica-Bold').fontSize(9.5)
    .text('SYLLABUS OVERVIEW', left + 12, sylY + 9);
  doc.fillColor('#1e293b').font('Helvetica').fontSize(9.5)
    .text(toPdfSafe(note.syllabus), left + 12, sylY + 23, { width: pageW - 24, lineGap: 2 });
  doc.y = sylY + 62;

  // Key Formulas Box
  doc.fillColor('#0b2450').font('Helvetica-Bold').fontSize(12)
    .text('KEY FORMULAS & IDENTITIES', left, doc.y);
  doc.moveDown(0.35);

  const fStartY = doc.y;
  const fBoxH = note.keyFormulas.length * 16 + 18;
  doc.rect(left, fStartY, pageW, fBoxH).fillAndStroke('#f8fafc', '#cbd5e1');
  let fy = fStartY + 10;
  doc.font('Courier').fontSize(9.2).fillColor('#0f172a');
  for (const formula of note.keyFormulas) {
    doc.text(`*  ${toPdfSafe(formula)}`, left + 12, fy, { width: pageW - 24 });
    fy += 16;
  }
  doc.y = fStartY + fBoxH + 14;

  // Circuit Schematic Box
  if (Array.isArray(note.circuitDiagram) && note.circuitDiagram.length > 0) {
    doc.fillColor('#0b2450').font('Helvetica-Bold').fontSize(12)
      .text('CIRCUIT SCHEMATIC', left, doc.y);
    doc.moveDown(0.35);
    const cStartY = doc.y;
    const cBoxH = note.circuitDiagram.length * 14 + 18;
    doc.rect(left, cStartY, pageW, cBoxH).fillAndStroke('#0b1c3a', '#3b82f6');
    let cy = cStartY + 10;
    doc.font('Courier').fontSize(9).fillColor('#cfe2ff');
    for (const line of note.circuitDiagram) {
      doc.text(toPdfSafe(line), left + 12, cy, { width: pageW - 24 });
      cy += 14;
    }
    doc.y = cStartY + cBoxH + 16;
  }

  // Detailed Study Notes Sections
  doc.fillColor('#0b2450').font('Helvetica-Bold').fontSize(12.5)
    .text('DETAILED MODULE NOTES', left, doc.y);
  doc.moveDown(0.4);

  for (const section of note.sections || []) {
    if (doc.y > 680) doc.addPage();
    doc.fillColor('#1d4ed8').font('Helvetica-Bold').fontSize(10.8)
      .text(toPdfSafe(section.heading), left, doc.y, { width: pageW });
    doc.moveDown(0.25);

    doc.fillColor('#1e293b').font('Helvetica').fontSize(9.8);
    for (const pt of section.points || []) {
      doc.text(`-  ${toPdfSafe(pt)}`, left + 10, doc.y, { width: pageW - 14, lineGap: 3 });
      doc.moveDown(0.22);
    }
    doc.moveDown(0.5);
  }

  // Important University / Exam Questions
  if (doc.y > 650) doc.addPage();
  doc.fillColor('#0b2450').font('Helvetica-Bold').fontSize(12.5)
    .text('IMPORTANT EXAM & PRACTICE QUESTIONS', left, doc.y);
  doc.moveDown(0.35);

  const qStartY = doc.y;
  doc.fillColor('#1e293b').font('Helvetica').fontSize(9.8);
  for (const q of note.examQuestions || []) {
    doc.text(toPdfSafe(q), left + 10, doc.y, { width: pageW - 14, lineGap: 3 });
    doc.moveDown(0.3);
  }
  doc.moveDown(0.6);

  // Reference & Source Links (Clickable inside PDF)
  if (doc.y > 680) doc.addPage();
  doc.moveTo(left, doc.y).lineTo(left + pageW, doc.y).strokeColor('#cbd5e1').lineWidth(0.8).stroke();
  doc.moveDown(0.5);
  doc.fillColor('#0b2450').font('Helvetica-Bold').fontSize(11.5)
    .text('OFFICIAL SOURCE & REFERENCE LINKS', left, doc.y);
  doc.moveDown(0.3);

  for (const src of note.sources || []) {
    doc.fillColor('#1d4ed8').font('Helvetica-Bold').fontSize(9.5)
      .text(toPdfSafe(`${src.label}: `), left + 10, doc.y, { continued: true });
    doc.fillColor('#2563eb').font('Helvetica').fontSize(9.2)
      .text(toPdfSafe(src.url), { link: src.url, underline: true });
    doc.moveDown(0.25);
  }

  // Footer
  const footerY = doc.page.height - 34;
  doc.fillColor('#64748b').font('Helvetica').fontSize(8)
    .text(
      `Q-INFINITY Quantum Learning Platform  |  ${note.code} ${note.moduleNumber}  |  Practice interactively at Quantum Lab`,
      left,
      footerY,
      { width: pageW, align: 'center' }
    );

  doc.end();
}
