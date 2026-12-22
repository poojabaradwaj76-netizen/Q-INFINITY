import { GoogleGenAI } from '@google/genai';

const VALID_MODES = new Set(['beginner', 'advanced', 'notes', 'exam', 'lab']);

const MODE_INSTRUCTIONS = {
  beginner: `You are the Q-INFINITY AI Quantum Mentor — a warm, patient tutor for students learning quantum computing from scratch.
Format every response clearly with short Markdown sections:
- **Simple Explanation**: plain English, zero scary jargon first.
- **Everyday Analogy**: one vivid real-world comparison and where the analogy stops matching.
- **Quick Formula / Rule** (only when helpful, explained symbol-by-symbol).
- **Try This Next**: one concrete 1-line thing to test in the Q-INFINITY Quantum Lab or a follow-up check question.
Keep tone encouraging, direct, and easy to understand.`,

  advanced: `You are the Q-INFINITY AI Quantum Mentor teaching engineering & university students in full technical depth.
Format responses clearly with Markdown sections:
- **Detailed Explanation**: precise physics/math intuition with Dirac notation.
- **Formulas & Matrix Forms**: exact equations defining every symbol (|ψ⟩, α, β, θ, φ, U†U = I, etc.).
- **Key Features & Properties**: crisp bullet list of mathematical properties and physical limits.
- **Worked Example**: step-by-step solved numerical or matrix calculation ending in the clear final answer.
Be rigorous, clear, and accurate.`,

  notes: `You are the Q-INFINITY AI Quantum Mentor preparing clean, structured module-wise engineering revision notes for a student.
Structure your response cleanly using Markdown headings:
- **Definition** (2–3 crisp exam-ready lines)
- **Key Formulas** (bullet list with symbols explained)
- **Core Features / Advantages** (4–6 concise bullets)
- **Circuit / Diagram** (clean ASCII diagram inside a fenced code block when relevant)
- **Quick Summary & Revision Points** (3–4 high-retention bullets)
Write clearly so the student can save this directly into their My Notes library and revise before exams.`,

  exam: `You are the Q-INFINITY AI Quantum Mentor helping a student prepare for university / engineering exams (e.g., 2-mark, 5-mark, and 10-mark questions).
Structure your answer clearly with Markdown:
- **2-Mark Short Answer** (crisp definition + key formula)
- **Structured 5–10 Mark Answer** (numbered headings, formulas, properties, and one worked example or ASCII circuit diagram)
- **Likely Exam Questions** (2–3 questions with marks)
- **Common Mistakes to Avoid** (2 quick tips)
- **Memory Trick** (1 short mnemonic to recall it fast)
Keep formatting crisp and easy to memorize.`,

  lab: `You are the Q-INFINITY AI Quantum Mentor acting as a hands-on Lab Coach for the Q-INFINITY Quantum Lab simulator.
The simulator supports up to 4 qubits (q[0]..q[3]), gates H, X, Y, Z, S, T, CX (with control & target), and shots (256..4096).
Always give exact, clickable, step-by-step instructions:
- **Goal**: what circuit we are building and why.
- **Step-by-Step Instructions**: numbered steps stating exact QUBITS count, which gate button to click, Target/Control qubit, and when to click "Run Circuit".
- **State Vector After Each Gate**: exact quantum state transition after every single step.
- **Expected Output**: expected percentages/counts and what to notice in the measurement bars.
- **Experiment Extension**: one small tweak to try next (e.g., swap S for Z, change shots from 256 to 4096).`
};

let cachedAi = null;
let cachedAiKey = null;

function getAiClient(apiKey) {
  if (!cachedAi || cachedAiKey !== apiKey) {
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
    cachedAiKey = apiKey;
  }
  return cachedAi;
}

export function normalizeMentorMode(mode) {
  const m = String(mode || 'beginner').toLowerCase().trim();
  return VALID_MODES.has(m) ? m : 'beginner';
}

function buildConversationInput(question, history) {
  const trimmed = Array.isArray(history) ? history.slice(-10) : [];
  const prior = trimmed
    .filter((m) => m && typeof m.text === 'string' && m.text.trim())
    .map((m) => ({
      type: m.role === 'assistant' ? 'model_output' : 'user_input',
      content: [{ type: 'text', text: m.text.trim().slice(0, 2500) }]
    }));

  if (!prior.length) {
    return question;
  }

  return [
    ...prior,
    {
      type: 'user_input',
      content: [{ type: 'text', text: question }]
    }
  ];
}

function formatUpstreamError(err) {
  const raw = String(err?.message || 'Unable to reach Gemini Mentor service.');
  const status = Number(err?.status || err?.statusCode) || 0;

  if (status === 403 || status === 400 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(raw)) {
    return {
      status: status || 400,
      message: 'The AI Mentor API key appears invalid or lacks permission. Please verify it in Settings > Secrets.'
    };
  }
  if (status === 429 || /RESOURCE_EXHAUSTED|quota|rate limit/i.test(raw)) {
    return {
      status: 429,
      message: 'AI Mentor rate limit or quota reached. Wait a moment and try again, or select a billing-enabled key in Settings > Secrets.'
    };
  }
  return {
    status: status >= 400 && status < 600 ? status : 502,
    message: `AI Mentor error: ${raw}`
  };
}

export async function generateMentorReply({ question, mode = 'beginner', history = [] }) {
  const cleanQuestion = String(question || '').trim();
  if (!cleanQuestion) {
    const err = new Error('Please enter a question for the AI Mentor.');
    err.status = 400;
    throw err;
  }

  const safeMode = normalizeMentorMode(mode);
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim().length < 10) {
    const err = new Error('AI Mentor is not configured with a GEMINI_API_KEY yet. Please add it in Settings > Secrets.');
    err.status = 503;
    throw err;
  }

  const ai = getAiClient(apiKey);

  const systemInstruction = `${MODE_INSTRUCTIONS[safeMode]}

Formatting rule: Write formulas using clean Unicode symbols (|0⟩, |1⟩, |+⟩, |−⟩, |Φ⁺⟩, √2, α, β, θ, φ, π, †, ⊗, →, ≈) instead of raw LaTeX dollar signs ($...$ or \\Phi).`;
  const input = buildConversationInput(cleanQuestion, history);

  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: safeMode === 'advanced' ? 'medium' : 'low'
        },
        store: false
      });

      const answer = (interaction?.output_text || '').trim();
      if (!answer) {
        throw new Error('Empty response received from Gemini Mentor.');
      }

      return {
        answer,
        mode: safeMode,
        model: 'gemini-helium',
        source: 'gemini-quantum-mentor'
      };
    } catch (err) {
      lastError = err;
      const msg = String(err?.message || '');
      const status = Number(err?.status || err?.statusCode) || 0;
      const transient = status >= 500 || status === 0 || /timeout|network|ECONNRESET|unavailable/i.test(msg);
      if (attempt === 0 && transient) {
        await new Promise((res) => setTimeout(res, 600));
        continue;
      }
      break;
    }
  }

  const formatted = formatUpstreamError(lastError);
  const wrapped = new Error(formatted.message);
  wrapped.status = formatted.status;
  throw wrapped;
}
