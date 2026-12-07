const OpenAI = require('openai');
const aiConfig = require('../config/aiConfig');
const { buildSystemPrompt } = require('../prompts/portfolioAssistant');

let client;

function getClient() {
  if (!aiConfig.isConfigured()) {
    const error = new Error('OpenAI API key is not configured');
    error.code = 'AI_NOT_CONFIGURED';
    throw error;
  }

  if (!client) {
    client = new OpenAI({
      apiKey: aiConfig.getApiKey(),
      timeout: 20000,
      maxRetries: 1
    });
  }

  return client;
}

/** Interpreta o JSON do modelo. Qualquer formato inesperado é tratado como bloqueio. */
function parseAnswer(raw) {
  try {
    const data = JSON.parse(raw);
    const answer = typeof data?.answer === 'string' ? data.answer.trim() : '';
    if (data?.allowed !== true || !answer) return { allowed: false, answer: '' };
    return { allowed: true, answer: answer.slice(0, 3000) };
  } catch {
    return { allowed: false, answer: '' };
  }
}

async function createAnswer({ message, history, context }) {
  const completion = await getClient().chat.completions.create({
    model: aiConfig.getModel(),
    temperature: 0.2,
    max_completion_tokens: 500,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: buildSystemPrompt(context) },
      ...history,
      { role: 'user', content: message }
    ]
  });

  const raw = completion.choices?.[0]?.message?.content;
  if (typeof raw !== 'string' || !raw.trim()) {
    const error = new Error('OpenAI returned an empty answer');
    error.code = 'EMPTY_RESPONSE';
    throw error;
  }

  return parseAnswer(raw);
}

module.exports = { createAnswer, parseAnswer };
