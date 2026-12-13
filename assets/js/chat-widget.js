(() => {
  const MAX_LENGTH = 1200;
  const root = document.createElement("div");
  root.dataset.chatMount = "";
  document.body.append(root);

  fetch("/api/widget", { cache: "no-store", headers: { Accept: "text/html" } })
    .then((response) => {
      if (!response.ok) throw new Error("Widget unavailable");
      return response.text();
    })
    .then((markup) => {
      root.innerHTML = markup;
      initChat(root);
    })
    .catch(() => {
      // Sem o servidor Express (Live Server, hospedagem estática, file://) o botão continua visível
      root.innerHTML = fallbackMarkup("assets/image/");
      initChat(root);
    });

  /** Mesmo markup de views/chat-widget.hbs, com caminhos relativos. */
  function fallbackMarkup(img) {
    const chip = (icon) =>
      `<button type="button" data-chat-suggestion=""><i class="fa-solid ${icon}" aria-hidden="true"></i><span></span></button>`;
    return `
<div class="portfolio-chat" data-chat-root data-lenis-prevent>
  <section class="portfolio-chat__panel" id="portfolio-chat-panel" role="dialog" aria-modal="false" aria-labelledby="portfolio-chat-title" hidden>
    <header class="portfolio-chat__header">
      <div class="portfolio-chat__identity">
        <span class="portfolio-chat__avatar-wrap">
          <img class="portfolio-chat__avatar" src="${img}ia-avatar.webp" alt="" aria-hidden="true">
          <span class="portfolio-chat__presence" aria-hidden="true"></span>
        </span>
        <div class="portfolio-chat__heading">
          <h2 id="portfolio-chat-title" data-chat-copy="title">al.ai</h2>
          <p data-chat-copy="status"></p>
        </div>
      </div>
      <div class="portfolio-chat__actions">
        <button class="portfolio-chat__icon-button" type="button" data-chat-reset><i class="fa-solid fa-rotate-right" aria-hidden="true"></i></button>
        <button class="portfolio-chat__icon-button" type="button" data-chat-close><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      </div>
    </header>
    <div class="portfolio-chat__messages" data-chat-messages role="log" aria-live="polite" aria-relevant="additions">
      <div class="portfolio-chat__intro" data-chat-intro>
        <img class="portfolio-chat__intro-avatar" src="${img}ia-avatar.webp" alt="" aria-hidden="true">
        <p class="portfolio-chat__intro-title" data-chat-copy="introTitle"></p>
        <p class="portfolio-chat__intro-text" data-chat-copy="introText"></p>
        <span class="portfolio-chat__scope" data-chat-copy="scope"></span>
      </div>
      <div class="portfolio-chat__suggestions" data-chat-suggestions>
        ${chip("fa-graduation-cap")}${chip("fa-folder-open")}${chip("fa-briefcase")}${chip("fa-layer-group")}
      </div>
    </div>
    <p class="portfolio-chat__error" data-chat-error role="status" hidden></p>
    <form class="portfolio-chat__form" data-chat-form>
      <label class="visually-hidden" for="portfolio-chat-input" data-chat-copy="inputLabel"></label>
      <textarea id="portfolio-chat-input" name="message" rows="1" maxlength="${MAX_LENGTH}" autocomplete="off" data-chat-copy="placeholder" required></textarea>
      <span class="portfolio-chat__counter" data-chat-counter aria-hidden="true" hidden></span>
      <button class="portfolio-chat__send" type="submit" data-chat-send><i class="fa-solid fa-arrow-up" aria-hidden="true"></i></button>
    </form>
    <p class="portfolio-chat__note"><i class="fa-solid fa-lock" aria-hidden="true"></i> <span data-chat-copy="note"></span></p>
  </section>
  <button class="portfolio-chat__launcher" type="button" aria-expanded="false" aria-controls="portfolio-chat-panel" data-chat-toggle>
    <i class="fa-solid fa-robot portfolio-chat__launcher-open" aria-hidden="true"></i>
    <i class="fa-solid fa-xmark portfolio-chat__launcher-close" aria-hidden="true"></i>
    <span class="visually-hidden" data-chat-copy="launcher"></span>
  </button>
</div>`;
  }

  /* ------------------------------------------------------------------
     Renderização segura de markdown leve (negrito, listas, links).
     Nada vindo da API passa por innerHTML.
     ------------------------------------------------------------------ */
  function renderInline(target, text) {
    const pattern = /\*\*([^*]+)\*\*|(https?:\/\/[^\s)]+[^\s).,;:!?])/g;
    let last = 0;
    let match;
    while ((match = pattern.exec(text))) {
      if (match.index > last) target.append(text.slice(last, match.index));
      if (match[1]) {
        const strong = document.createElement("strong");
        strong.textContent = match[1];
        target.append(strong);
      } else {
        const link = document.createElement("a");
        link.href = match[2];
        link.textContent = match[2].replace(/^https?:\/\/(www\.)?/, "");
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        target.append(link);
      }
      last = pattern.lastIndex;
    }
    if (last < text.length) target.append(text.slice(last));
  }

  function renderRich(target, text) {
    let list = null;
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.trim();
      const item = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
      if (item) {
        const ordered = /^\d/.test(line);
        if (!list || (list.tagName === "OL") !== ordered) {
          list = document.createElement(ordered ? "ol" : "ul");
          target.append(list);
        }
        const li = document.createElement("li");
        renderInline(li, item[1]);
        list.append(li);
      } else if (line) {
        list = null;
        const p = document.createElement("p");
        renderInline(p, line);
        target.append(p);
      } else {
        list = null;
      }
    }
  }

  function initChat(mount) {
    const panel = mount.querySelector("#portfolio-chat-panel");
    const toggle = mount.querySelector("[data-chat-toggle]");
    const close = mount.querySelector("[data-chat-close]");
    const reset = mount.querySelector("[data-chat-reset]");
    const form = mount.querySelector("[data-chat-form]");
    const input = form.elements.message;
    const messagesNode = mount.querySelector("[data-chat-messages]");
    const intro = mount.querySelector("[data-chat-intro]");
    const suggestions = mount.querySelector("[data-chat-suggestions]");
    const errorNode = mount.querySelector("[data-chat-error]");
    const sendButton = mount.querySelector("[data-chat-send]");
    const counter = mount.querySelector("[data-chat-counter]");
    const avatarSrc = mount.querySelector(".portfolio-chat__avatar").getAttribute("src");
    const blockedImageSrc = avatarSrc.replace(/ia-avatar\.webp$/, "pode_nao.jpg");
    const conversation = [];
    let isSending = false;

    const copy = {
      pt: {
        title: "al.ai",
        status: "Assistente do Henrique · online",
        inputLabel: "Sua pergunta",
        placeholder: "Pergunte sobre o Henrique...",
        note: "Respostas por IA",
        launcher: "Pergunte ao al.ai",
        open: "Abrir conversa",
        close: "Fechar conversa",
        send: "Enviar mensagem",
        reset: "Nova conversa",
        introTitle: "Oi! Eu sou o al.ai",
        introText:
          "Pergunte sobre a trajetória, os projetos, a experiência, a formação ou as tecnologias do Henrique.",
        // scope: "Respondo apenas sobre o Henrique",
        prompts: [
          "O que Henrique está estudando?",
          "Quais projetos ele desenvolveu?",
          "Onde Henrique trabalha atualmente?",
          "Quais tecnologias ele usa?",
        ],
        suggestions: ["Formação", "Projetos", "Experiência", "Tecnologias"],
        typing: "al.ai está digitando",
        error: "Não consegui responder agora. Tente novamente.",
        offline: "O assistente está offline agora. Fale com o Henrique pelo formulário de contato.",
        notConfigured:
          "O chat ainda não está configurado. Adicione uma chave OpenAI válida em OPENAI_API_KEY no arquivo .env e reinicie o servidor.",
        rateLimited: "Muitas perguntas seguidas. Aguarde um instante e tente de novo.",
        limit: "A pergunta deve ter até 1.200 caracteres.",
        blockedAlt: 'Meme de uma coruja com a legenda "pode não, man"',
        blockedFallback: "Pode não, man! Eu só respondo sobre o Henrique.",
        tryInstead: "Tente perguntar:",
      },
      en: {
        title: "al.ai",
        status: "Henrique’s assistant · online",
        inputLabel: "Your question",
        placeholder: "Ask about Henrique...",
        note: "AI answers, about Henrique only.",
        launcher: "Ask al.ai",
        open: "Open chat",
        close: "Close chat",
        send: "Send message",
        reset: "New chat",
        introTitle: "Hi! I’m al.ai",
        introText:
          "Ask about Henrique’s background, projects, experience, education or technologies.",
        scope: "I only answer about Henrique",
        prompts: [
          "What is Henrique studying?",
          "Which projects has he built?",
          "Where does he currently work?",
          "Which technologies does he use?",
        ],
        suggestions: ["Education", "Projects", "Experience", "Technologies"],
        typing: "al.ai is typing",
        error: "I could not answer right now. Please try again.",
        offline: "The assistant is offline right now. Reach Henrique through the contact form.",
        notConfigured:
          "The chat is not configured yet. Add a valid OpenAI key to OPENAI_API_KEY in .env and restart the server.",
        rateLimited: "Too many questions in a row. Wait a moment and try again.",
        limit: "Your question must be 1,200 characters or fewer.",
        blockedAlt: 'Meme of an owl captioned "pode não, man" (nope, man)',
        blockedFallback: "Nope! I only answer questions about Henrique.",
        tryInstead: "Try asking:",
      },
    };

    const lang = () => (document.documentElement.dataset.lang === "en" ? "en" : "pt");
    const currentCopy = () => copy[lang()];

    function updateLanguage() {
      const text = currentCopy();
      mount.querySelectorAll("[data-chat-copy]").forEach((node) => {
        const key = node.dataset.chatCopy;
        if (key === "placeholder") node.placeholder = text.placeholder;
        else if (text[key]) node.textContent = text[key];
      });
      toggle.setAttribute("aria-label", panel.hidden ? text.open : text.close);
      toggle.title = text.launcher;
      [
        [close, text.close],
        [reset, text.reset],
        [sendButton, text.send],
      ].forEach(([button, label]) => {
        button.setAttribute("aria-label", label);
        button.title = label;
      });
      suggestions.querySelectorAll("[data-chat-suggestion]").forEach((button, index) => {
        button.querySelector("span").textContent = text.suggestions[index];
        button.dataset.chatSuggestion = text.prompts[index];
      });
    }

    function setOpen(open) {
      panel.hidden = !open;
      mount.querySelector("[data-chat-root]").classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? currentCopy().close : currentCopy().open);
      if (open) input.focus();
    }

    function scrollToEnd() {
      messagesNode.scrollTo({ top: messagesNode.scrollHeight, behavior: "smooth" });
    }

    /** Cria uma linha de mensagem; devolve o balão para preenchimento. */
    function addRow(role, extraClass = "") {
      const row = document.createElement("div");
      row.className = `portfolio-chat__row portfolio-chat__row--${role}`;
      if (role === "assistant") {
        const avatar = document.createElement("img");
        avatar.className = "portfolio-chat__row-avatar";
        avatar.src = avatarSrc;
        avatar.alt = "";
        row.append(avatar);
      }
      const bubble = document.createElement("div");
      bubble.className = `portfolio-chat__bubble ${extraClass}`.trim();
      row.append(bubble);
      messagesNode.insertBefore(row, suggestions);
      scrollToEnd();
      return bubble;
    }

    function addUserMessage(text) {
      addRow("user").textContent = text;
    }

    function addAssistantMessage(text) {
      renderRich(addRow("assistant"), text);
    }

    function addTyping() {
      const bubble = addRow("assistant", "portfolio-chat__bubble--typing");
      bubble.setAttribute("aria-label", currentCopy().typing);
      bubble.innerHTML = "<span></span><span></span><span></span>";
      return bubble.parentElement;
    }

    function addBlockedMessage(text) {
      const bubble = addRow("assistant", "portfolio-chat__bubble--blocked");
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      image.src = blockedImageSrc;
      image.alt = currentCopy().blockedAlt;
      image.width = 528;
      image.height = 393;
      image.addEventListener("load", scrollToEnd, { once: true });
      figure.append(image);
      const body = document.createElement("div");
      body.className = "portfolio-chat__blocked-body";
      renderRich(body, text || currentCopy().blockedFallback);
      bubble.append(figure, body);
      // Redireciona o visitante para o que o assistente pode responder
      showSuggestions(true);
    }

    function showSuggestions(asFollowUp) {
      suggestions.hidden = false;
      suggestions.classList.toggle("is-follow-up", asFollowUp);
      suggestions.dataset.label = asFollowUp ? currentCopy().tryInstead : "";
      messagesNode.append(suggestions);
      scrollToEnd();
    }

    function showError(message) {
      errorNode.textContent = message;
      errorNode.hidden = false;
    }

    function autosize() {
      input.style.height = "auto";
      input.style.height = `${Math.min(input.scrollHeight, 132)}px`;
      const remaining = MAX_LENGTH - input.value.length;
      counter.hidden = remaining > 200;
      counter.textContent = String(remaining);
    }

    async function sendMessage(rawMessage) {
      const message = rawMessage.trim();
      if (!message || isSending) return;
      if (message.length > MAX_LENGTH) return showError(currentCopy().limit);

      isSending = true;
      errorNode.hidden = true;
      intro.hidden = true;
      suggestions.hidden = true;
      addUserMessage(message);
      const typing = addTyping();
      sendButton.disabled = true;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ message, history: conversation.slice(-8), lang: lang() }),
        });
        const data = await response.json().catch(() => null);
        typing.remove();

        if (!response.ok || !data || typeof data.answer !== "string") {
          const text = currentCopy();
          showError(
            response.status === 503
              ? text.notConfigured
              : response.status === 429
                ? text.rateLimited
                : response.status === 404 || !data
                  ? text.offline
                  : text.error,
          );
          return;
        }

        if (data.blocked) {
          // Turnos bloqueados ficam fora do histórico para não contaminar o contexto
          addBlockedMessage(data.answer);
          return;
        }

        addAssistantMessage(data.answer);
        conversation.push(
          { role: "user", content: message },
          { role: "assistant", content: data.answer },
        );
      } catch {
        typing.remove();
        showError(currentCopy().offline);
      } finally {
        isSending = false;
        sendButton.disabled = false;
        input.focus();
      }
    }

    function resetConversation() {
      conversation.length = 0;
      messagesNode.querySelectorAll(".portfolio-chat__row").forEach((row) => row.remove());
      errorNode.hidden = true;
      intro.hidden = false;
      messagesNode.prepend(intro);
      intro.after(suggestions);
      suggestions.hidden = false;
      suggestions.classList.remove("is-follow-up");
      suggestions.dataset.label = "";
      input.value = "";
      autosize();
      input.focus();
    }

    toggle.addEventListener("click", () => setOpen(panel.hidden));
    close.addEventListener("click", () => setOpen(false));
    reset.addEventListener("click", resetConversation);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = input.value;
      input.value = "";
      autosize();
      sendMessage(message);
    });
    input.addEventListener("input", autosize);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        form.requestSubmit();
      }
    });
    suggestions.addEventListener("click", (event) => {
      const button = event.target.closest("[data-chat-suggestion]");
      if (button) sendMessage(button.dataset.chatSuggestion);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panel.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });

    updateLanguage();
    new MutationObserver(updateLanguage).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-lang"],
    });
  }
})();
