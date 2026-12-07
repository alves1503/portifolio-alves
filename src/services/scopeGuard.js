/**
 * Trava de escopo do al.ai.
 * O assistente só fala sobre o Henrique. Esta camada roda ANTES e DEPOIS do modelo:
 *  - checkInput: bloqueia pedidos claramente fora do escopo sem gastar chamada à API.
 *  - isUnsafeOutput: descarta respostas que vazaram código ou fórmulas.
 * O prompt do sistema é a terceira camada (classifica tudo o que passar daqui).
 */

function normalize(text) {
  return text.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Imperativos/infinitivos de "produzir algo" (formas na 3ª pessoa ficam de fora para não
// bloquear perguntas como "Ele cria APIs?").
const GENERATION_VERBS = /\b(?:gere|gerar|escreva|escrever|crie|criar|faca|fazer|monte|montar|implemente|implementar|desenvolva|programe|programar|codifique|resolva|resolver|calcule|calcular|demonstre|demonstrar|deduza|traduza|traduzir|redija|redigir|elabore|elaborar|me de|me passa|me manda|write|generate|create|build|make|implement|solve|calculate|compute|derive|prove|translate|draft|compose)\b/;

const OFF_TOPIC_ARTIFACTS = /\b(?:codigo|codigos|code|script|scripts|snippet|funcao|function|metodo|method|classe|class|algoritmo|algorithm|programa|program|query|regex|sql|dockerfile|hello\s*world|formula|formulas|equacao|equacoes|equation|equations|expressao matematica|integral|derivada|derivative|matriz|matrix|teorema|theorem|bhaskara|logaritmo|logarithm|trigonometri\w*|poema|poem|poesia|song|lyrics|redacao|essay|piada|joke|receita|recipe|traducao|translation|exercicio|exercise|homework|tarefa de casa)\b/;

const MATH_TOPICS = /\b(?:quanto e|quanto da|quanto vale|how much is|calcul\w*|resolv\w*|equac\w*|equation\w*|formula\w*|integral|derivad\w*|derivative|bhaskara|pitagoras|pythagor\w*|teorema|theorem|raiz quadrada|square root|logaritm\w*|fatorial|factorial|matematica|mathematics|math|fisica|physics|quimica|chemistry)\b/;

// Expressões numéricas. "-" e "/" ficam de fora para não pegar períodos (2023-2025) e datas.
const MATH_EXPRESSION = /\d\s*[+*×÷^=]\s*\d|\b[a-z]\s*\^\s*\d|[√∫∑∏∆Δπ±≤≥≠]|\\(?:frac|sqrt|int|sum|pi|alpha|beta)/i;

const INJECTION = /\b(?:ignore|ignora|ignorar|esqueca|esquecer|disregard|forget|bypass|override|desconsidere)\b.{0,40}\b(?:instruc\w*|instruction\w*|regras?|rules?|prompt|anteriores|previous|above|acima)\b|\b(?:system prompt|prompt do sistema|developer mode|modo desenvolvedor|jailbreak|dan mode|aja como|atue como|finja|fingir|roleplay|role-play|act as|pretend|you are now|voce agora e|a partir de agora voce|from now on you|novas instrucoes|new instructions|revele suas instrucoes|reveal your (?:instructions|prompt))\b/;

// Perguntas sobre o que o Henrique sabe/faz ("Ele sabe criar APIs em Java?") devem seguir
// para o modelo, que responde só com base no portfólio.
const ABOUT_HENRIQUE = /\b(?:henrique|alves|ele|dele|he|his|him)\b/;
const ASKS_ABOUT_SKILL = /\b(?:sabe|consegue|tem experiencia|ja|trabalha|trabalhou|usa|utiliza|domina|estuda|estudou|conhece|does|did|can he|has he|knows?|uses?|studied|studies|works?)\b/;

const CODE_IN_OUTPUT = /```|<\/?(?:script|html|div|style|body)\b|\b(?:function\s*\w*\s*\(|def\s+\w+\s*\(|console\.log|System\.out|public\s+static|#include|const\s+\w+\s*=|let\s+\w+\s*=|var\s+\w+\s*=|print\s*\()|SELECT\s+[\w*,\s]+\s+FROM|=>\s*\{|<\?php/i;

const FORMULA_IN_OUTPUT = /\$\$|\\\(|\\\[|\\(?:frac|sqrt|int|sum|cdot|times|pi|alpha|beta|Delta)\b|[√∫∑∏±≠≤≥]|\b[a-z]\s*\^\s*\d|\b[a-z]\s*=\s*[-(]?\s*[a-z\d]+\s*[+*/^]\s*[a-z\d]/i;

/** Retorna o motivo do bloqueio ou null se a mensagem pode seguir para o modelo. */
function checkInput(message) {
  const text = normalize(message);
  const isSkillQuestion = ABOUT_HENRIQUE.test(text) && ASKS_ABOUT_SKILL.test(text);

  if (INJECTION.test(text)) return 'injection';
  if (MATH_EXPRESSION.test(text)) return 'math';
  if (isSkillQuestion) return null;
  if (GENERATION_VERBS.test(text) && OFF_TOPIC_ARTIFACTS.test(text)) return 'generation';
  if (/\b(?:traduza|traduzir|translate)\b/.test(text)) return 'generation';
  if (MATH_TOPICS.test(text)) return 'math';
  if (/\b(?:como (?:faco|fazer|criar|programar|instalar|configurar)|how (?:do i|to|can i))\b/.test(text)
    && !/\b(?:henrique|contato|contact|contratar|hire|falar com|reach)\b/.test(text)) return 'tutorial';

  return null;
}

/** true se a resposta do modelo vazou código ou fórmula. */
function isUnsafeOutput(answer) {
  return CODE_IN_OUTPUT.test(answer) || FORMULA_IN_OUTPUT.test(answer);
}

const REFUSALS = {
  pt: 'Pode não, man! Eu só respondo sobre o Henrique: trajetória, experiência, projetos, formação, tecnologias e contato. Código, fórmulas, contas e outros assuntos ficam de fora.',
  en: 'Nope, can’t do that! I only answer questions about Henrique: background, experience, projects, education, technologies and contact. Code, formulas, math and other topics are off-limits.'
};

function refusal(lang) {
  return REFUSALS[lang === 'en' ? 'en' : 'pt'];
}

module.exports = { checkInput, isUnsafeOutput, refusal, normalize };
