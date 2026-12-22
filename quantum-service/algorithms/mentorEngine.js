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

const VALID_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);

let cachedAi = null;
let cachedAiKey = null;
let cachedAudioAi = null;
let cachedAudioAiKey = null;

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

function getAudioAiClient(apiKey) {
  if (!cachedAudioAi || cachedAudioAiKey !== apiKey) {
    cachedAudioAi = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
    cachedAudioAiKey = apiKey;
  }
  return cachedAudioAi;
}

export function normalizeMentorMode(mode) {
  const m = String(mode || 'beginner').toLowerCase().trim();
  return VALID_MODES.has(m) ? m : 'beginner';
}

export function toSpokenEnglish(rawText) {
  return String(rawText || '')
    .replace(/```[\s\S]*?```/g, ' Check the diagram shown in the written notes. ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\|Φ⁺⟩|\|Phi\+>/g, 'the Bell state phi plus')
    .replace(/\|Φ⁻⟩|\|Phi->/g, 'the Bell state phi minus')
    .replace(/\|Ψ⁺⟩|\|Psi\+>/g, 'the Bell state psi plus')
    .replace(/\|Ψ⁻⟩|\|Psi->/g, 'the Bell state psi minus')
    .replace(/\|00⟩/g, 'state zero zero')
    .replace(/\|01⟩/g, 'state zero one')
    .replace(/\|10⟩/g, 'state one zero')
    .replace(/\|11⟩/g, 'state one one')
    .replace(/\|0⟩/g, 'ket zero')
    .replace(/\|1⟩/g, 'ket one')
    .replace(/\|\+⟩/g, 'the plus state')
    .replace(/\|−⟩|\|-⟩/g, 'the minus state')
    .replace(/\|ψ⟩/g, 'psi')
    .replace(/√2/g, 'square root of two')
    .replace(/⊗/g, ' tensor product ')
    .replace(/†/g, ' dagger ')
    .replace(/→/g, ' becomes ')
    .replace(/≈/g, ' is approximately ')
    .replace(/≤/g, ' less than or equal to ')
    .replace(/≥/g, ' greater than or equal to ')
    .replace(/±/g, ' plus or minus ')
    .replace(/π/g, 'pi')
    .replace(/θ/g, 'theta')
    .replace(/φ/g, 'phi')
    .replace(/α/g, 'alpha')
    .replace(/β/g, 'beta')
    .replace(/[#*_>-]{1,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1400);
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

Formatting rule: Write formulas inside "answer" using clean Unicode symbols (|0⟩, |1⟩, |+⟩, |−⟩, |Φ⁺⟩, √2, α, β, θ, φ, π, †, ⊗, →, ≈) instead of raw LaTeX dollar signs ($...$ or \\Phi).

IMPORTANT — Dual Output (Written + Voice Explanation):
Return a JSON object with exactly two fields:
1. "answer": Your full formatted Markdown written explanation (headings, formulas, features, worked examples, ASCII diagrams).
2. "voiceScript": A warm, conversational 70–120 word spoken explanation in very simple everyday English, as if a friendly teacher is explaining the topic out loud to a student. Do NOT read markdown bullets, code blocks, or raw symbols — say words like "ket zero", "square root of two", or "Bell state phi plus" naturally, and explain the idea clearly rather than reading the text verbatim.`;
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
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              answer: {
                type: 'string',
                description: 'Full structured Markdown written explanation.'
              },
              voiceScript: {
                type: 'string',
                description: 'Warm, natural plain-English spoken explanation (70-120 words, no markdown or symbols).'
              }
            },
            required: ['answer', 'voiceScript']
          }
        },
        store: false
      });

      const rawOutput = (interaction?.output_text || '').trim();
      if (!rawOutput) {
        throw new Error('Empty response received from Gemini Mentor.');
      }

      let answer = rawOutput;
      let voiceScript = '';
      try {
        const parsed = JSON.parse(rawOutput);
        if (parsed && typeof parsed.answer === 'string' && parsed.answer.trim()) {
          answer = parsed.answer.trim();
          voiceScript = typeof parsed.voiceScript === 'string' ? parsed.voiceScript.trim() : '';
        }
      } catch {
        // If model returned raw markdown instead of JSON, keep it cleanly
      }

      if (!voiceScript) {
        voiceScript = toSpokenEnglish(answer);
      }

      return {
        answer,
        voiceScript,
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

export async function generateMentorVoice({ text, voice = 'Kore', mode = 'beginner' }) {
  const spoken = toSpokenEnglish(text);
  if (!spoken) {
    const err = new Error('No explanation text available to speak.');
    err.status = 400;
    throw err;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim().length < 10) {
    const err = new Error('Voice tutor is not configured with a GEMINI_API_KEY yet. Please add it in Settings > Secrets.');
    err.status = 503;
    throw err;
  }

  const safeVoice = VALID_VOICES.has(voice) ? voice : 'Kore';
  const styleHint =
    mode === 'exam'
      ? 'Calm, encouraging teacher helping a student memorize key exam ideas clearly'
      : mode === 'lab'
        ? 'Clear, friendly lab coach guiding a student step by step'
        : 'Warm, patient quantum physics tutor explaining simply in natural conversational English';

  const audioAi = getAudioAiClient(apiKey);

  try {
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: spoken,
          annotations: [
            {
              type: 'speech_metadata',
              style: styleHint
            }
          ]
        }
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: 'en-US',
            voice: safeVoice
          }
        ]
      },
      store: false
    });

    const audio = interaction?.output_audio;
    if (!audio?.data) {
      throw new Error('No audio returned from voice synthesis service.');
    }

    return {
      audioBase64: audio.data,
      mimeType: audio.mime_type || 'audio/wav',
      voice: safeVoice,
      voiceScript: spoken,
      model: 'gemini-3.8-flash-lite-tts'
    };
  } catch (err) {
    const formatted = formatUpstreamError(err);
    const wrapped = new Error(formatted.message);
    wrapped.status = formatted.status;
    throw wrapped;
  }
}
