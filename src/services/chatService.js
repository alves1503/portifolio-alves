const knowledgeService = require('./knowledgeService');
const openaiService = require('./openaiService');
const scopeGuard = require('./scopeGuard');

/** Idioma da mensagem; na dúvida, o idioma da página. */
function detectLanguage(message, pageLang) {
  const text = scopeGuard.normalize(message);
  const en = (text.match(/\b(?:the|is|are|what|which|who|how|why|does|did|can|could|you|your|his|he|him|please|tell|about|write|give)\b/g) || []).length;
  const pt = (text.match(/\b(?:o|a|os|as|que|qual|quais|quem|como|por|ele|dele|voce|me|fale|sobre|para|uma|um|faz|tem)\b/g) || []).length;
  if (en > pt) return 'en';
  if (pt > en) return 'pt';
  return pageLang === 'en' ? 'en' : 'pt';
}

function isHiringQuestion(message) {
  const text = scopeGuard.normalize(message);
  return /\b(?:contrat\w*|processo\s+seletivo|recrut\w*|hire|hiring|recruit\w*)\b/.test(text)
    || /\b(?:escolh\w*|selecion\w*|choose|select|recommend\w*|recomend\w*)\b.{0,30}\b(?:henrique|ele|him)\b/.test(text);
}

function hiringReply(lang) {
  return lang === 'en'
    ? 'Henrique is worth considering for a developer role based on documented experience:\n- As an **IT Assistant at Lider Interiores**, he develops and maintains web applications, APIs and business solutions.\n- He built **Alves.CRM**, combining WhatsApp support, lead management, GPT-4o mini, RAG and human handoff.\n- He is pursuing a degree in **Systems Analysis and Development at PUC Minas**, currently deepening his studies in Java, Spring Boot and AWS.\n\nHis fit depends on the role requirements. Project: https://github.com/alves1503/crm-alves'
    : 'Henrique pode ser considerado para uma vaga de desenvolvimento por combinar experiência profissional e projeto prático:\n- Como **Assistente de TI na Lider Interiores**, desenvolve e mantém aplicações web, APIs e soluções para o negócio.\n- Desenvolveu o **Alves.CRM**, que reúne atendimento via WhatsApp, gestão de leads, GPT-4o mini, RAG e encaminhamento para uma pessoa.\n- Cursa **Análise e Desenvolvimento de Sistemas na PUC Minas** e está aprofundando os estudos em Java, Spring Boot e AWS.\n\nA aderência depende dos requisitos da vaga. Projeto: https://github.com/alves1503/crm-alves';
}

/** @returns {Promise<{ answer: string, blocked: boolean, reason?: string }>} */
async function createReply({ message, history, lang: pageLang }) {
  const lang = detectLanguage(message, pageLang);
  const blocked = (reason) => ({ answer: scopeGuard.refusal(lang), blocked: true, reason });

  const inputReason = scopeGuard.checkInput(message);
  if (inputReason) return blocked(inputReason);

  if (isHiringQuestion(message)) return { answer: hiringReply(lang), blocked: false };

  const context = knowledgeService.findRelevantContext(message);
  const result = await openaiService.createAnswer({ message, history, context });

  if (!result.allowed) return blocked('model');
  if (scopeGuard.isUnsafeOutput(result.answer)) return blocked('output');

  return { answer: result.answer, blocked: false };
}

module.exports = { createReply };
