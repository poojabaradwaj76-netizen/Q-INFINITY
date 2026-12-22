import { EXPLORE_CONCEPTS, UNDERSTAND_CONCEPTS } from '../models/contentModel.js';
import { getResourcesPayload, getModuleNoteByCode } from '../models/resourceModel.js';
import { streamModuleNotePdf } from '../utils/pdfGenerator.js';

export function listExploreConcepts(_req, res) {
  res.json({ concepts: EXPLORE_CONCEPTS });
}

export function listUnderstandConcepts(_req, res) {
  res.json({ concepts: UNDERSTAND_CONCEPTS });
}

export function listResources(_req, res) {
  res.json(getResourcesPayload());
}

export function downloadModuleNotePdf(req, res) {
  const note = getModuleNoteByCode(req.params.moduleCode);
  if (!note) {
    return res.status(404).json({ error: 'Module PDF note not found.' });
  }
  streamModuleNotePdf(res, note);
}
