/* ==========================================================================
   PORTFÓLIO — SCRIPT PRINCIPAL
   Organizado por funcionalidade para facilitar manutenção.
   ========================================================================== */
(() => {
'use strict';

const translations = {
  pt: {
    title: 'Henrique Alves — Desenvolvedor Full-Stack | Java, Node.js e IA',
    metaDescription: 'Portfólio de Henrique Alves, desenvolvedor full-stack em Minas Gerais. Projetos com Java, Spring Boot, Node.js, Python e IA: LLMs, RAG e assistentes de voz.',
    'a11y.skip': 'Pular para o conteúdo',
    'nav.about': 'Sobre',
    'nav.tech': 'Tecnologias',
    'nav.projects': 'Projetos',
    'nav.experience': 'Experiência',
    'nav.education': 'Formação',
    'nav.contact': 'Contato',
    'hero.hello': 'Olá, eu sou o Henrique Alves.',
    'hero.srTitle': 'Henrique Alves, desenvolvedor',
    'hero.subtitle': 'Desenvolvedor Full-Stack focado em soluções web escaláveis, integrações de sistemas e automações com IA, com atenção a performance, usabilidade e arquitetura sustentável.',
    'hero.ctaPrimary': 'Ver projetos',
    'hero.ctaSecondary': 'Baixar currículo',
    'hero.chatNow': 'agora',
    'hero.chatBubble': 'Pergunte sobre os projetos do Henrique.',
    'hero.statusTitle': 'Disponível para oportunidades',
    'hero.statusPlace': 'Minas Gerais, Brasil',
    'about.title': 'Sobre mim',
    'about.profileLabel': 'perfil',
    'about.role': 'Desenvolvedor Full-Stack',
    'about.cv': 'Currículo',
    'about.lead': 'Construo produtos digitais, APIs e automações que resolvem desafios reais com eficiência e escalabilidade.',
    'about.body1': 'Sou desenvolvedor Full-Stack e entrego código limpo, arquitetura robusta e interfaces intuitivas, sempre buscando resultados mensuráveis para usuários e negócios.',
    'about.body2': 'Atuo em back-end, integração de sistemas, automação e inteligência artificial, com Node.js, React, PHP, Python, MySQL, Docker e n8n. Busco evolução contínua e uma visão estratégica de tecnologia, produto e entrega.',
    'about.factNow': 'Hoje',
    'about.factNowValue': 'Assistente de TI na Lider Interiores',
    'about.factStudy': 'Estudando',
    'about.factStudyValue': 'Análise e Desenvolvimento de Sistemas na PUC Minas',
    'about.factFocus': 'Foco',
    'about.factFocusValue': 'Back-end, integrações e IA aplicada',
    'about.factBase': 'Base',
    'about.quote': 'Tudo o que fizerem, façam de todo o coração, como para o Senhor.',
    'about.signature': 'Colossenses 3:23',
    'tech.title': 'Tecnologias',
    'tech.subtitle': 'Ferramentas que uso para construir aplicações modernas e seguras.',
    'tech.frontend': 'Front-end',
    'tech.frontendText': 'Interfaces responsivas, acessíveis e rápidas.',
    'tech.backend': 'Back-end e dados',
    'tech.backendText': 'APIs, regras de negócio e bancos de dados.',
    'tech.cloud': 'Cloud, IA e ferramentas',
    'tech.cloudText': 'Deploy, automação e o dia a dia de desenvolvimento.',
    'tech.genai': 'IA generativa',
    'projects.title': 'Projetos selecionados',
    'projects.subtitle': 'Casos reais que mostram minha atuação em desenvolvimento web, back-end e experiência do usuário.',
    'projects.code': 'Código no GitHub',
    'projects.live': 'Ver ao vivo',
    'projects.viewCode': 'Ver código',
    'projects.viewLive': 'Ver ao vivo',
    'projects.alvesCrmTitle': 'Alves.CRM — Atendimento inteligente com IA',
    'projects.alvesCrmText': 'CRM web para gerenciar atendimentos, conversas via WhatsApp, leads e reuniões. Integra um agente GPT-4o mini com RAG para responder sobre serviços, qualificar leads e apoiar agendamentos, com encaminhamento para atendimento humano quando falta contexto.',
    'projects.qwenN8nTitle': 'Agente de IA para WhatsApp — Qwen e n8n',
    'projects.qwenN8nText': 'Laboratório experimental com Qwen 3.6 Plus, n8n, Evolution API, MySQL e RAG para consultar produtos e responder pelo WhatsApp. Explora agentes, ferramentas e testes de prompt injection; não é destinado a produção.',
    'projects.chatbotTitle': 'Chatbot inteligente para atendimento',
    'projects.chatbotText': 'Aplicação full-stack de atendimento automatizado com chat em tempo real, integração Gemini API, catálogo de produtos em banco de dados e documentação Swagger, com arquitetura clara e ambiente Docker.',
    'projects.complaintsTitle': 'Plataforma de gestão de denúncias',
    'projects.complaintsText': 'Solução acadêmica em ASP.NET Core MVC para registro, acompanhamento e gestão de denúncias, com autenticação, controle por perfil e persistência em SQL Server via Entity Framework.',
    'projects.editorsTitle': 'Conexão Editores',
    'projects.editorsText': 'Plataforma front-end para conectar clientes e editores de vídeo, com interface institucional, páginas de apresentação, cadastro e login, e navegação fluida entre seções.',
    'projects.accountTitle': 'Account — Simulador financeiro',
    'projects.accountText': 'Aplicação de terminal para simular operações bancárias como criação de conta, depósitos, saques e consultas de saldo, com armazenamento local em JSON.',
    'projects.alchatTitle': 'ALCHAT — Laboratório local de LLM',
    'projects.alchatText': 'Chat no estilo ChatGPT que roda o Qwen3-0.6B localmente na CPU, com respostas em streaming, histórico persistente, RAG com documentos próprios e fine-tuning com SFT e LoRA. Um laboratório para entender na prática como um assistente de IA funciona por dentro.',
    'projects.halenTitle': 'HALEN — Assistente pessoal de IA por voz',
    'projects.halenText': 'Assistente pessoal inspirado no J.A.R.V.I.S. que conversa por voz ou texto, guarda memória semântica entre conversas e executa ações no computador, como abrir programas, abas e links, sempre mediante autorização.',
    'projects.casaFormaTitle': 'Casa Forma — Experimente móveis no seu ambiente',
    'projects.casaFormaText': 'Aplicação web que mostra os móveis do catálogo em uma foto do ambiente do cliente para ajudar na decisão de compra. Conta com painel administrativo para fotos e produtos, API REST em FastAPI e persistência em MySQL.',
    'projects.carousel': 'carrossel',
    'projects.carouselLabel': 'Projetos',
    'projects.prev': 'Projeto anterior',
    'projects.next': 'Próximo projeto',
    'projects.goTo': 'Ir para',
    'projects.slideOf': 'de',
    'experience.title': 'Experiência profissional',
    'experience.current': 'Atual',
    'experience.liderMeta': '3 cargos, com crescimento interno até a área de TI',
    'experience.pucMeta': 'Monitoria acadêmica',
    'experience.itPeriod': 'Mar 2026 — atual',
    'experience.itTitle': 'Assistente de TI',
    'experience.itText': 'Desenvolvimento de aplicações web com PHP (MVC), HTML, CSS, JavaScript e Bootstrap, além de APIs REST e integrações Node.js. Implantação de soluções de IA, incluindo chatbots com RAG, embeddings e integração a bancos de dados para automação de processos.',
    'experience.planningPeriod': 'Out 2024 — Fev 2026',
    'experience.planningTitle': 'Assistente de planejamento e controle de produção',
    'experience.planningText': 'Apoio ao planejamento e controle de produção com relatórios, análise de dados, monitoramento de ordens e suporte à otimização de processos.',
    'experience.mentorPeriod': 'Ago 2025 — Dez 2025',
    'experience.mentorTitle': 'Monitor de projeto Front-End',
    'experience.mentorText': 'Mentoria acadêmica em engenharia de software, lógica, algoritmos e desenvolvimento web. Atuei em orientações práticas com Figma, HTML, CSS, JavaScript e Git.',
    'experience.traineePeriod': 'Ago 2026 — Set 2024',
    'experience.traineeTitle': 'Aprendiz administrativo',
    'experience.traineeText': 'Atuação como aprendiz administrativo, desenvolvendo organização, comunicação, trabalho em equipe e apoio às rotinas administrativas da empresa.',
    'education.title': 'Formação e aprendizado contínuo',
    'education.tabDegree': 'Graduação',
    'education.tabTech': 'Certificação técnica',
    'education.tabLang': 'Idiomas',
    'education.tabCourses': 'Cursos',
    'education.degreeTitle': 'Graduação em Análise e Desenvolvimento de Sistemas',
    'education.degreeMeta': 'Pontifícia Universidade Católica de Minas Gerais, 2025 a 2028',
    'education.degreeText': 'Formação voltada a engenharia de software, estruturas de dados e desenvolvimento web.',
    'education.techTitle': 'Formação técnica em qualificação profissional',
    'education.techMeta': 'Pontifícia Universidade Católica de Minas Gerais, 2025 a 2026',
    'education.techText': 'Fundamentos sólidos em lógica de programação, Front-End, Back-End, banco de dados e redes.',
    'education.langTitle': 'Inglês — Nível básico',
    'education.langMeta': 'KNN / Knowledge Now, desde 2025',
    'education.langText': 'Inglês em desenvolvimento, com capacidade para leitura de documentação técnica e compreensão de conteúdos de tecnologia.',
    'education.courseHtml': 'HTML5 e CSS3',
    'education.courseHtmlMeta': 'Curso em Vídeo, 2025',
    'education.courseAlgorithms': 'Algoritmos e lógica de programação',
    'education.courseAlgorithmsMeta': 'Udemy, 2025',
    'education.courseFigma': 'PRO FIGMA | UI DESIGN com Figma do zero ao especialista',
    'education.courseFigmaMeta': 'Udemy, 2025',
    'education.courseGemini': 'Imersão IA Google Gemini',
    'education.courseGeminiMeta': 'Alura, 2025',
    'education.courseGit': 'Git e GitHub do básico ao avançado',
    'education.courseGitMeta': 'Udemy, 2025',
    'education.courseWex': 'WEX - End to End Engineering',
    'education.courseWexMeta': 'DIO, 2025',
    'education.courseN8n': 'Santander 2025 - Automação com N8N',
    'education.courseN8nMeta': 'Udemy, 2025',
    'education.subtitle': 'Da graduação aos cursos rápidos: estudo de forma contínua o que aplico no dia a dia, de engenharia de software a automação e IA.',
    'education.focusAreas': 'Áreas de foco',
    'education.degreeTag1': 'Engenharia de software',
    'education.degreeTag2': 'Estruturas de dados',
    'education.degreeTag3': 'Desenvolvimento web',
    'education.techTag1': 'Lógica de programação',
    'education.techTag2': 'Banco de dados',
    'education.techTag3': 'Redes',
    'education.langTag1': 'Leitura de documentação',
    'education.langTag2': 'Conteúdo técnico',
    'education.badgeBrand': 'credencial',
    'education.badgeStatus': 'aprendendo',
    'education.badgeTechTitle': 'Formação técnica',
    'education.badgeLangTitle': 'Inglês',
    'education.badgeLangMeta': 'KNN · desde 2025',
    'education.badgeLangLevel': 'Básico, em evolução',
    'education.badgeProgress': '{n}% concluído',
    'education.badgeDone': 'Concluído',
    'education.badgeCourses': '{n} cursos',
    'education.badgeFocus': 'Em foco',
    'education.badgeHint': 'Arraste ou toque no crachá',
    'education.bgPlay': 'Reproduzir vídeo de fundo',
    'education.bgPause': 'Pausar vídeo de fundo',
    'education.badgeHintStatic': 'Toque no crachá para trocar de aba',
    'contact.cursor': 'você',
    'contact.title': 'Vamos construir algo relevante juntos?',
    'contact.subtitle': 'Aberto a novos projetos, parcerias e oportunidades.',
    'contact.text': 'Disponível para projetos em desenvolvimento web, automação e soluções digitais que geram valor real.',
    'form.name': 'Nome',
    'form.email': 'E-mail',
    'form.message': 'Mensagem',
    'form.submit': 'Enviar mensagem',
    'form.namePlaceholder': 'Seu nome',
    'form.emailPlaceholder': 'seu@email.com',
    'form.messagePlaceholder': 'Conte um pouco sobre seu projeto...',
    'form.invalid': 'Preencha nome, um e-mail válido e a mensagem antes de enviar.',
    'form.success': 'Seu aplicativo de e-mail deve abrir com a mensagem pronta. Obrigado pelo contato!',
    'footer.about': 'Sobre',
    'footer.tech': 'Tecnologias',
    'footer.projects': 'Projetos',
    'footer.experience': 'Experiência',
    'footer.education': 'Formação',
    'footer.contact': 'Contato',
    'footer.top': 'Voltar ao topo',
    'footer.copyright': '© <span id="year"></span> Henrique Alves. Todos os direitos reservados.',
    'aria.themeDark': 'Ativar tema escuro',
    'aria.themeLight': 'Ativar tema claro',
    'aria.menuOpen': 'Abrir menu',
    'aria.menuClose': 'Fechar menu'
  },
  en: {
    title: 'Henrique Alves — Full-Stack Developer | Java, Node.js & AI',
    metaDescription: 'Portfolio of Henrique Alves, a full-stack developer in Minas Gerais, Brazil. Projects with Java, Spring Boot, Node.js, Python and AI: LLMs, RAG and voice assistants.',
    'a11y.skip': 'Skip to content',
    'nav.about': 'About',
    'nav.tech': 'Technologies',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'hero.hello': 'Hi, I’m Henrique Alves.',
    'hero.srTitle': 'Henrique Alves, developer',
    'hero.subtitle': 'Full-Stack developer focused on scalable web solutions, system integrations and AI automations, with strong attention to performance, usability and clean architecture.',
    'hero.ctaPrimary': 'See projects',
    'hero.ctaSecondary': 'Download résumé',
    'hero.chatNow': 'now',
    'hero.chatBubble': 'Ask about Henrique’s projects.',
    'hero.statusTitle': 'Open to opportunities',
    'hero.statusPlace': 'Minas Gerais, Brazil',
    'about.title': 'About me',
    'about.profileLabel': 'profile',
    'about.role': 'Full-Stack Developer',
    'about.cv': 'Résumé',
    'about.lead': 'I build digital products, APIs and automations that solve real problems with efficiency and scalability.',
    'about.body1': 'I am a Full-Stack developer who delivers clean code, robust architecture and intuitive interfaces, always aiming for measurable impact for users and businesses.',
    'about.body2': 'I work across back-end, systems integration, automation and AI, using Node.js, React, PHP, Python, MySQL, Docker and n8n. I keep evolving my technical skills and a strategic view of technology, product and delivery.',
    'about.factNow': 'Now',
    'about.factNowValue': 'IT Assistant at Lider Interiores',
    'about.factStudy': 'Studying',
    'about.factStudyValue': 'Systems Analysis and Development at PUC Minas',
    'about.factFocus': 'Focus',
    'about.factFocusValue': 'Back-end, integrations and applied AI',
    'about.factBase': 'Based in',
    'about.quote': 'Whatever you do, work at it with all your heart, as working for the Lord.',
    'about.signature': 'Colossians 3:23',
    'tech.title': 'Technologies',
    'tech.subtitle': 'The tools I use to build modern and reliable applications.',
    'tech.frontend': 'Front-end',
    'tech.frontendText': 'Responsive, accessible and fast interfaces.',
    'tech.backend': 'Back-end and data',
    'tech.backendText': 'APIs, business rules and databases.',
    'tech.cloud': 'Cloud, AI and tools',
    'tech.cloudText': 'Deployment, automation and everyday development.',
    'tech.genai': 'Generative AI',
    'projects.title': 'Selected projects',
    'projects.subtitle': 'Real cases that show my work in web development, back-end and user experience.',
    'projects.code': 'Code on GitHub',
    'projects.live': 'View live',
    'projects.viewCode': 'View code',
    'projects.viewLive': 'View live',
    'projects.alvesCrmTitle': 'Alves.CRM — AI-powered customer service',
    'projects.alvesCrmText': 'Web CRM for managing support requests, WhatsApp conversations, leads and meetings. It integrates a GPT-4o mini agent with RAG to answer service questions, qualify leads and assist with scheduling, with human handoff whenever context is insufficient.',
    'projects.qwenN8nTitle': 'WhatsApp AI agent — Qwen and n8n',
    'projects.qwenN8nText': 'Experimental lab using Qwen 3.6 Plus, n8n, Evolution API, MySQL and RAG to look up products and reply through WhatsApp. Explores agents, tools and prompt-injection testing; it is not intended for production.',
    'projects.chatbotTitle': 'AI-powered customer support chatbot',
    'projects.chatbotText': 'Full-stack support app with real-time chat, Gemini API integration, a product catalog in a database and Swagger documentation, with a clear architecture and Docker environment.',
    'projects.complaintsTitle': 'Complaint management platform',
    'projects.complaintsText': 'Academic solution built with ASP.NET Core MVC for reporting, tracking and managing complaints, with authentication, role-based access and SQL Server persistence via Entity Framework.',
    'projects.editorsTitle': 'Editors Connection',
    'projects.editorsText': 'Front-end platform that connects clients and video editors, with an institutional interface, presentation pages, sign-up and login, and smooth navigation between sections.',
    'projects.accountTitle': 'Account — Financial simulator',
    'projects.accountText': 'Command-line app that simulates banking operations such as account creation, deposits, withdrawals and balance checks, using local JSON storage.',
    'projects.alchatTitle': 'ALCHAT — Local LLM lab',
    'projects.alchatText': 'ChatGPT-style chat that runs Qwen3-0.6B locally on the CPU, with streaming responses, persistent history, RAG over your own documents and fine-tuning with SFT and LoRA. A hands-on lab for understanding how an AI assistant works under the hood.',
    'projects.halenTitle': 'HALEN — Voice-driven personal AI assistant',
    'projects.halenText': 'Personal assistant inspired by J.A.R.V.I.S. that talks by voice or text, keeps semantic memory across conversations and performs actions on the computer, such as opening programs, tabs and links, always with the user’s permission.',
    'projects.casaFormaTitle': 'Casa Forma — Try furniture in your own space',
    'projects.casaFormaText': 'Web app that shows catalog furniture in a photo of the customer’s own room to help with the buying decision. It includes an admin panel for photos and products, a FastAPI REST API and MySQL persistence.',
    'projects.carousel': 'carousel',
    'projects.carouselLabel': 'Projects',
    'projects.prev': 'Previous project',
    'projects.next': 'Next project',
    'projects.goTo': 'Go to',
    'projects.slideOf': 'of',
    'experience.title': 'Professional experience',
    'experience.current': 'Current',
    'experience.liderMeta': '3 roles, growing internally into the IT team',
    'experience.pucMeta': 'Academic mentoring',
    'experience.itPeriod': 'Mar 2026 — present',
    'experience.itTitle': 'IT Assistant',
    'experience.itText': 'Built web applications with PHP (MVC), HTML, CSS, JavaScript and Bootstrap, along with REST APIs and Node.js integrations. Delivered AI solutions including chatbots with RAG, embeddings and database integration for process automation.',
    'experience.planningPeriod': 'Oct 2024 — Feb 2026',
    'experience.planningTitle': 'Production planning and control assistant',
    'experience.planningText': 'Supported production planning and control through reports, data analysis, order monitoring and process improvement.',
    'experience.mentorPeriod': 'Aug 2025 — Dec 2025',
    'experience.mentorTitle': 'Front-End project mentor',
    'experience.mentorText': 'Academic mentoring in software engineering, logic, algorithms and web development. Guided hands-on work with Figma, HTML, CSS, JavaScript and Git.',
    'experience.traineePeriod': 'Aug 2026 — Sep 2024',
    'experience.traineeTitle': 'Administrative trainee',
    'experience.traineeText': 'Developed organization, communication and teamwork skills while supporting the company’s daily administrative routines.',
    'education.title': 'Education and continuous learning',
    'education.tabDegree': 'Degree',
    'education.tabTech': 'Certification',
    'education.tabLang': 'Languages',
    'education.tabCourses': 'Courses',
    'education.degreeTitle': 'Degree in Systems Analysis and Development',
    'education.degreeMeta': 'Pontifical Catholic University of Minas Gerais, 2025 to 2028',
    'education.degreeText': 'Academic training focused on software engineering, data structures and web development.',
    'education.techTitle': 'Technical qualification certificate',
    'education.techMeta': 'Pontifical Catholic University of Minas Gerais, 2025 to 2026',
    'education.techText': 'Solid foundation in programming logic, front-end, back-end, databases and networking.',
    'education.langTitle': 'English — Beginner level',
    'education.langMeta': 'KNN / Knowledge Now, since 2025',
    'education.langText': 'Improving English, able to read technical documentation and follow technology content.',
    'education.courseHtml': 'HTML5 and CSS3',
    'education.courseHtmlMeta': 'Curso em Vídeo, 2025',
    'education.courseAlgorithms': 'Algorithms and programming logic',
    'education.courseAlgorithmsMeta': 'Udemy, 2025',
    'education.courseFigma': 'PRO FIGMA | UI DESIGN with Figma from zero to expert',
    'education.courseFigmaMeta': 'Udemy, 2025',
    'education.courseGemini': 'Google Gemini AI immersion',
    'education.courseGeminiMeta': 'Alura, 2025',
    'education.courseGit': 'Git and GitHub from beginner to advanced',
    'education.courseGitMeta': 'Udemy, 2025',
    'education.courseWex': 'WEX - End to End Engineering',
    'education.courseWexMeta': 'DIO, 2025',
    'education.courseN8n': 'Santander 2025 - Automation with N8N',
    'education.courseN8nMeta': 'Udemy, 2025',
    'education.subtitle': 'From my degree to short courses: I keep studying what I apply every day, from software engineering to automation and AI.',
    'education.focusAreas': 'Focus areas',
    'education.degreeTag1': 'Software engineering',
    'education.degreeTag2': 'Data structures',
    'education.degreeTag3': 'Web development',
    'education.techTag1': 'Programming logic',
    'education.techTag2': 'Databases',
    'education.techTag3': 'Networking',
    'education.langTag1': 'Reading documentation',
    'education.langTag2': 'Technical content',
    'education.badgeBrand': 'credential',
    'education.badgeStatus': 'learning',
    'education.badgeTechTitle': 'Technical program',
    'education.badgeLangTitle': 'English',
    'education.badgeLangMeta': 'KNN · since 2025',
    'education.badgeLangLevel': 'Beginner, improving',
    'education.badgeProgress': '{n}% complete',
    'education.badgeDone': 'Completed',
    'education.badgeCourses': '{n} courses',
    'education.badgeFocus': 'In focus',
    'education.badgeHint': 'Drag or tap the badge',
    'education.bgPlay': 'Play background video',
    'education.bgPause': 'Pause background video',
    'education.badgeHintStatic': 'Tap the badge to switch tabs',
    'contact.cursor': 'you',
    'contact.title': 'Shall we build something meaningful together?',
    'contact.subtitle': 'Open to new projects, collaborations and opportunities.',
    'contact.text': 'Available for web development, automation and digital solutions that deliver real value.',
    'form.name': 'Name',
    'form.email': 'Email',
    'form.message': 'Message',
    'form.submit': 'Send message',
    'form.namePlaceholder': 'Your name',
    'form.emailPlaceholder': 'your@email.com',
    'form.messagePlaceholder': 'Tell me about your project...',
    'form.invalid': 'Add your name, a valid email and a message before sending.',
    'form.success': 'Your email app should open with the message ready. Thanks for reaching out!',
    'footer.about': 'About',
    'footer.tech': 'Technologies',
    'footer.projects': 'Projects',
    'footer.experience': 'Experience',
    'footer.education': 'Education',
    'footer.contact': 'Contact',
    'footer.top': 'Back to top',
    'footer.copyright': '© <span id="year"></span> Henrique Alves. All rights reserved.',
    'aria.themeDark': 'Switch to dark theme',
    'aria.themeLight': 'Switch to light theme',
    'aria.menuOpen': 'Open menu',
    'aria.menuClose': 'Close menu'
  }
};

const CONTACT_EMAIL = 'henriquefdalves15@email.com';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const root = document.documentElement;
let lenis = null;

const lang = () => (root.getAttribute('data-lang') === 'en' ? 'en' : 'pt');
const t = (key) => translations[lang()][key] || translations.pt[key] || '';

document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initTheme();
  initLanguageToggle();
  initHeaderScroll();
  initMobileNav();
  initActiveNavLink();
  initTitleReveal();
  initHero();
  initProjectHoverLabel();
  initProjectsCarousel();
  initContactCanvas();
  initBgVideo();
  initTabs();
  initBadge();
  initContactForm();
  initBackToTop();
});

/* --------------------------------------------------------------------
   UTILITÁRIOS
   -------------------------------------------------------------------- */
const easeInOutSine = (x) => -(Math.cos(Math.PI * x) - 1) / 2;
const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);
const rand = (min, max) => Math.random() * (max - min) + min;
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

/** Um único requestAnimationFrame para todas as animações contínuas. */
const ticker = (() => {
  const tasks = new Set();
  let rafId = null;

  function loop(now) {
    tasks.forEach((fn) => fn(now));
    rafId = tasks.size ? requestAnimationFrame(loop) : null;
  }

  return {
    add(fn) {
      tasks.add(fn);
      if (!rafId) rafId = requestAnimationFrame(loop);
    },
    remove(fn) {
      tasks.delete(fn);
    }
  };
})();

/** Chama onChange(true/false) quando o elemento entra/sai da tela. */
function watchVisibility(el, onChange, rootMargin = '0px') {
  if (!('IntersectionObserver' in window)) {
    onChange(true);
    return;
  }
  new IntersectionObserver((entries) => onChange(entries[0].isIntersecting), { rootMargin }).observe(el);
}

/* --------------------------------------------------------------------
   SCROLL SUAVE (Lenis) + ÂNCORAS
   -------------------------------------------------------------------- */
function initSmoothScroll() {
  if (!prefersReducedMotion && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false });
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    const target = hash.length > 1 ? document.querySelector(hash) : null;
    if (!target) return;

    e.preventDefault();
    scrollToTarget(target);
    history.replaceState(null, '', hash);

    // Move o foco para a seção para leitores de tela e teclado
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
}

function scrollToTarget(target) {
  const header = document.getElementById('header');
  const offset = target.id === 'home' || target.id === 'main' ? 0 : -(header.offsetHeight + 8);

  if (lenis) {
    lenis.scrollTo(target.id === 'home' ? 0 : target, { offset, duration: 1.2 });
  } else {
    const top = target.id === 'home' ? 0 : target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }
}

/* --------------------------------------------------------------------
   TEMA CLARO / ESCURO
   -------------------------------------------------------------------- */
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const STORAGE_KEY = 'portfolio-theme';

  const update = () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', t(isDark ? 'aria.themeLight' : 'aria.themeDark'));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#141416' : '#ffffff');
  };

  update();
  document.addEventListener('portfolio:lang', update);

  toggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', 'dark');
    try { localStorage.setItem(STORAGE_KEY, isDark ? 'light' : 'dark'); } catch (e) { /* sem storage */ }
    update();
  });
}

/* --------------------------------------------------------------------
   IDIOMA / TRADUÇÃO
   -------------------------------------------------------------------- */
function initLanguageToggle() {
  const toggle = document.getElementById('langToggle');
  const STORAGE_KEY = 'portfolio-language';
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* sem storage */ }

  applyLanguage(saved === 'en' ? 'en' : 'pt');

  toggle.addEventListener('click', () => {
    const next = lang() === 'en' ? 'pt' : 'en';
    applyLanguage(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* sem storage */ }
  });

  function applyLanguage(code) {
    const dict = translations[code];
    root.setAttribute('data-lang', code);
    root.setAttribute('lang', code === 'en' ? 'en' : 'pt-BR');
    toggle.textContent = code === 'en' ? 'PT' : 'EN';
    toggle.setAttribute('aria-label', code === 'en' ? 'Mudar para português' : 'Switch to English');

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', dict.metaDescription);
    document.title = dict.title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = dict[el.getAttribute('data-i18n')];
      if (!value) return;
      if (el.getAttribute('data-i18n-html') === 'true') el.innerHTML = value;
      else el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const value = dict[el.getAttribute('data-i18n-attr')];
      if (value) el.setAttribute('placeholder', value);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const value = dict[el.getAttribute('data-i18n-aria')];
      if (value) el.setAttribute('aria-label', value);
    });

    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    document.dispatchEvent(new CustomEvent('portfolio:lang', { detail: code }));
  }
}

/* --------------------------------------------------------------------
   HEADER — FUNDO AO ROLAR
   -------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* --------------------------------------------------------------------
   MENU MOBILE
   -------------------------------------------------------------------- */
function initMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  const setOpen = (isOpen) => {
    nav.classList.toggle('is-open', isOpen);
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', t(isOpen ? 'aria.menuClose' : 'aria.menuOpen'));
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (lenis) isOpen ? lenis.stop() : lenis.start();
  };

  navToggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.querySelectorAll('.nav__link').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      navToggle.focus();
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (mq) => {
    if (mq.matches) setOpen(false);
  });
}

/* --------------------------------------------------------------------
   LINK ATIVO NA NAV CONFORME A SEÇÃO VISÍVEL
   -------------------------------------------------------------------- */
function initActiveNavLink() {
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.nav__link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      links.forEach((link) => {
        const active = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------
   REVELAÇÃO DOS TÍTULOS DE SEÇÃO
   -------------------------------------------------------------------- */
function initTitleReveal() {
  const titles = document.querySelectorAll('.js-title');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    titles.forEach((el) => el.classList.add('is-in'));
    return;
  }

  // Observa o elemento pai: o Chrome não reporta interseção de alvos 100% recortados por clip-path
  const byParent = new Map();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      byParent.get(entry.target).classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });

  titles.forEach((el) => {
    byParent.set(el.parentElement, el);
    observer.observe(el.parentElement);
  });
}

/* ====================================================================
   HERO — CANVAS
   ==================================================================== */
function initHero() {
  const hero = document.getElementById('home');
  if (!hero) return;

  const state = { visible: true };
  watchVisibility(hero, (v) => { state.visible = v; });

  splitHeroTitle(hero);
  initSelection(hero);
  initHeroGrid(hero);
  initChatCard(hero);
  const cursors = initHeroCursors(hero, state);
  const floats = initFloatCards(hero, state);
  const typing = initCodeTyping(hero, state);

  // Intro orquestrada: espera as fontes para não "pular" o título
  const start = () => {
    if (root.classList.contains('is-ready')) return;
    root.classList.add('is-ready');
    setTimeout(() => hero.querySelector('.js-selection').classList.add('is-selected'), prefersReducedMotion ? 0 : 1050);
    cursors.start();
    floats.start();
    setTimeout(typing.start, prefersReducedMotion ? 0 : 1300);
  };

  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]).then(start);
  } else {
    start();
  }
}

function splitHeroTitle(hero) {
  const word = hero.querySelector('.hero__word');
  const text = word.textContent;
  word.innerHTML = [...text]
    .map((ch, i) => `<span class="char" style="--i:${i}" aria-hidden="true">${ch}</span>`)
    .join('');
  // Mantém o texto legível para leitores de tela
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;
  word.after(sr);
}

/** Caixa de seleção: dimensões ao vivo e arrastar (desktop). */
function initSelection(hero) {
  const selection = hero.querySelector('.js-selection');
  const size = hero.querySelector('.js-size');

  const updateSize = () => {
    const r = selection.getBoundingClientRect();
    size.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
  };
  updateSize();
  if ('ResizeObserver' in window) new ResizeObserver(updateSize).observe(selection);

  if (!hasFinePointer) return;
  selection.classList.add('is-draggable');

  let dx = 0;
  let dy = 0;
  let startX = 0;
  let startY = 0;
  let dragging = false;

  selection.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    startX = e.clientX - dx;
    startY = e.clientY - dy;
    selection.setPointerCapture(e.pointerId);
    selection.classList.add('is-dragging', 'is-selected');
    selection.style.transition = 'none';
  });

  selection.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const limitX = window.innerWidth * 0.3;
    const limitY = window.innerHeight * 0.25;
    dx = clamp(e.clientX - startX, -limitX, limitX);
    dy = clamp(e.clientY - startY, -limitY, limitY);
    selection.style.setProperty('--dx', `${dx}px`);
    selection.style.setProperty('--dy', `${dy}px`);
    size.textContent = `X ${Math.round(dx)}  Y ${Math.round(dy)}`;
  });

  const end = () => {
    if (!dragging) return;
    dragging = false;
    selection.classList.remove('is-dragging');
    updateSize();
  };
  selection.addEventListener('pointerup', end);
  selection.addEventListener('pointercancel', end);

  // Duplo clique devolve o título ao lugar
  selection.addEventListener('dblclick', () => {
    dx = 0;
    dy = 0;
    selection.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)';
    selection.style.setProperty('--dx', '0px');
    selection.style.setProperty('--dy', '0px');
  });
}

/** Grade de fundo que acende as células sob o mouse, deixando um rastro. */
function initHeroGrid(hero) {
  const grid = hero.querySelector('.js-grid');
  let cw = 64;
  let ch = 64;

  const measure = () => {
    const w = grid.offsetWidth;
    const h = grid.offsetHeight;
    if (!w || !h) return;
    const target = w < 640 ? 48 : 64;
    cw = w / Math.max(1, Math.round(w / target));
    ch = h / Math.max(1, Math.round(h / target));
    grid.style.setProperty('--cw', `${cw}px`);
    grid.style.setProperty('--ch', `${ch}px`);
  };
  measure();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(measure, 150);
  }, { passive: true });

  if (!hasFinePointer || prefersReducedMotion) return;

  const pool = Array.from({ length: 14 }, () => {
    const el = document.createElement('div');
    el.className = 'grid-lit';
    grid.appendChild(el);
    return el;
  });
  let next = 0;
  let lastCell = '';

  hero.addEventListener('pointermove', (e) => {
    const rect = grid.getBoundingClientRect();
    const col = Math.floor((e.clientX - rect.left) / cw);
    const row = Math.floor((e.clientY - rect.top) / ch);
    const key = `${col}:${row}`;
    if (key === lastCell || col < 0 || row < 0) return;
    lastCell = key;

    const el = pool[next];
    next = (next + 1) % pool.length;
    el.style.transform = `translate(${col * cw}px, ${row * ch}px)`;
    el.classList.add('is-lit');
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('is-lit')));
  }, { passive: true });
}

/** Cursores "multiplayer": entram escalonados e passeiam pelo canvas. */
function initHeroCursors(hero, state) {
  const els = [...hero.querySelectorAll('.js-mcursor')];
  // Movimento menor em telas estreitas para não cobrir o texto
  const k = window.innerWidth < 760 ? 0.35 : 1;

  const cursors = els.map((el) => {
    const [fx, fy] = (el.dataset.from || '0,0').split(',').map(Number);
    const path = (el.dataset.path || '0,0').split(' ').map((p) => p.split(',').map((n) => Number(n) * k));
    return {
      el,
      delay: Number(el.dataset.delay) || 0,
      from: { x: fx, y: fy },
      path,
      x: fx,
      y: fy,
      seg: 0,
      phase: 'wait',
      t0: 0,
      dur: 0,
      a: null,
      b: null
    };
  });

  const place = (c) => {
    c.el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0)`;
  };

  const click = (c) => {
    c.el.classList.add('is-click');
    setTimeout(() => c.el.classList.remove('is-click'), 160);
  };

  function nextSegment(c, now) {
    const a = c.path[c.seg];
    c.seg = (c.seg + 1) % c.path.length;
    const b = c.path[c.seg];
    c.a = { x: a[0], y: a[1] };
    c.b = { x: b[0], y: b[1] };
    c.phase = 'move';
    c.t0 = now + rand(350, 1300);
    c.dur = rand(1900, 3000);
  }

  function tick(now) {
    if (!state.visible) return;
    cursors.forEach((c) => {
      if (c.phase === 'wait') return;
      if (c.phase === 'enter') {
        const p = clamp((now - c.t0) / c.dur, 0, 1);
        const e = easeOutCubic(p);
        c.x = c.from.x * (1 - e);
        c.y = c.from.y * (1 - e);
        place(c);
        if (p >= 1) {
          click(c);
          nextSegment(c, now);
        }
        return;
      }
      if (now < c.t0) return;
      const p = clamp((now - c.t0) / c.dur, 0, 1);
      const e = easeInOutSine(p);
      c.x = c.a.x + (c.b.x - c.a.x) * e;
      c.y = c.a.y + (c.b.y - c.a.y) * e;
      place(c);
      if (p >= 1) {
        if (Math.random() < 0.45) click(c);
        nextSegment(c, now);
      }
    });
  }

  return {
    start() {
      if (prefersReducedMotion) {
        cursors.forEach((c) => {
          c.x = 0;
          c.y = 0;
          place(c);
          c.el.classList.add('is-visible');
        });
        return;
      }
      cursors.forEach((c) => {
        place(c);
        setTimeout(() => {
          c.el.classList.add('is-visible');
          c.phase = 'enter';
          c.t0 = performance.now();
          c.dur = 1500;
        }, 600 + c.delay);
      });
      ticker.add(tick);
    }
  };
}

/** Cartões flutuantes: flutuação lenta + parallax ao rolar. */
function initFloatCards(hero, state) {
  const cards = [...hero.querySelectorAll('.js-float')].map((el, i) => ({
    el,
    depth: Number(el.dataset.depth) || 0.3,
    phase: i * 1.7
  }));

  function tick(now) {
    if (!state.visible) return;
    const scroll = window.scrollY;
    cards.forEach((c) => {
      const float = Math.sin(now / 1400 + c.phase) * 6;
      const y = float - scroll * c.depth * 0.45;
      c.el.style.setProperty('--fy', `${y.toFixed(1)}px`);
    });
  }

  return {
    start() {
      if (!prefersReducedMotion && cards.length) ticker.add(tick);
    }
  };
}

/** Cartão de código que se digita sozinho. */
function initCodeTyping(hero, state) {
  const target = hero.querySelector('.js-typing');
  if (!target) return { start() { } };

  // Cada linha é uma lista de [texto, classe]
  const code = {
    pt: [
      [['const ', 'tk-k'], ['henrique', ''], [' = {', '']],
      [['  local', 'tk-p'], [': ', ''], ["'Minas Gerais, BR'", 'tk-s'], [',', '']],
      [['  stack', 'tk-p'], [': [', ''], ["'Node'", 'tk-s'], [', ', ''], ["'Java'", 'tk-s'], [', ', ''], ["'React'", 'tk-s'], ['],', '']],
      [['  foco', 'tk-p'], [': ', ''], ["'back-end + IA'", 'tk-s'], [',', '']],
      [['  disponivel', 'tk-p'], [': ', ''], ['true', 'tk-k'], [',', '']],
      [['};', '']]
    ],
    en: [
      [['const ', 'tk-k'], ['henrique', ''], [' = {', '']],
      [['  location', 'tk-p'], [': ', ''], ["'Minas Gerais, BR'", 'tk-s'], [',', '']],
      [['  stack', 'tk-p'], [': [', ''], ["'Node'", 'tk-s'], [', ', ''], ["'Java'", 'tk-s'], [', ', ''], ["'React'", 'tk-s'], ['],', '']],
      [['  focus', 'tk-p'], [': ', ''], ["'back-end + AI'", 'tk-s'], [',', '']],
      [['  available', 'tk-p'], [': ', ''], ['true', 'tk-k'], [',', '']],
      [['};', '']]
    ]
  };

  const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // Transforma em tokens lineares (com quebras de linha) para digitar
  const flatten = (lines) => {
    const tokens = [];
    lines.forEach((line, i) => {
      line.forEach((tok) => tokens.push(tok));
      if (i < lines.length - 1) tokens.push(['\n', '']);
    });
    return tokens;
  };

  const render = (tokens, count) => {
    let left = count;
    let html = '';
    for (const [text, cls] of tokens) {
      if (left <= 0) break;
      const part = escape(text.slice(0, left));
      left -= text.length;
      html += cls ? `<span class="${cls}">${part}</span>` : part;
    }
    target.innerHTML = html;
  };

  const total = (tokens) => tokens.reduce((n, [text]) => n + text.length, 0);

  let tokens = flatten(code[lang()]);
  let count = 0;
  let mode = 'type';
  let nextAt = 0;

  document.addEventListener('portfolio:lang', () => {
    tokens = flatten(code[lang()]);
    if (prefersReducedMotion) render(tokens, Infinity);
    else count = Math.min(count, total(tokens));
  });

  function tick(now) {
    if (!state.visible || now < nextAt) return;
    if (mode === 'type') {
      count += 1;
      render(tokens, count);
      const ch = flatTextAt(tokens, count - 1);
      nextAt = now + (ch === '\n' ? 220 : rand(28, 70));
      if (count >= total(tokens)) {
        mode = 'hold';
        nextAt = now + 5200;
      }
    } else if (mode === 'hold') {
      mode = 'erase';
    } else {
      count = Math.max(0, count - 4);
      render(tokens, count);
      nextAt = now + 16;
      if (count === 0) {
        mode = 'type';
        nextAt = now + 600;
      }
    }
  }

  function flatTextAt(toks, index) {
    let i = index;
    for (const [text] of toks) {
      if (i < text.length) return text[i];
      i -= text.length;
    }
    return '';
  }

  return {
    start() {
      if (prefersReducedMotion) {
        render(tokens, Infinity);
        return;
      }
      ticker.add(tick);
    }
  };
}

/** O balão do al.ai no hero abre o widget de chat. */
function initChatCard(hero) {
  const btn = hero.querySelector('.js-open-chat');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const launcher = document.querySelector('[data-chat-toggle]');
    if (launcher) {
      const panel = document.getElementById('portfolio-chat-panel');
      if (!panel || panel.hidden) launcher.click();
      const input = document.querySelector('[data-chat-form] input, [data-chat-form] textarea');
      if (input) setTimeout(() => input.focus(), 250);
    } else {
      scrollToTarget(document.getElementById('contato'));
    }
  });
}

/* --------------------------------------------------------------------
   PROJETOS — CURSOR-ETIQUETA QUE SEGUE O MOUSE
   -------------------------------------------------------------------- */
function initProjectHoverLabel() {
  const label = document.querySelector('.hover-label');
  const text = document.querySelector('.js-hover-label-text');
  if (!label || !hasFinePointer) return;

  const move = (e) => {
    label.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  };

  document.querySelectorAll('.js-hover-label').forEach((media) => {
    media.addEventListener('pointerenter', (e) => {
      text.textContent = t(media.dataset.labelKey);
      move(e);
      label.classList.add('is-visible');
    });
    media.addEventListener('pointermove', move, { passive: true });
    media.addEventListener('pointerleave', () => label.classList.remove('is-visible'));
  });

  // Esconde ao rolar com a roda sem mover o mouse
  window.addEventListener('scroll', () => label.classList.remove('is-visible'), { passive: true });
}

/* --------------------------------------------------------------------
   PROJETOS — CARROSSEL
   Dois modos, escolhidos conforme o dispositivo (e refeitos ao redimensionar):
   - preso (desktop com mouse/trackpad): o painel fica fixo na tela e a rolagem
     vertical da página move os cards na horizontal;
   - nativo (celular, telas baixas, movimento reduzido): trilho com scroll
     horizontal e snap, arrastável com o dedo ou o mouse.
   Nos dois, setas e pontos de paginação levam ao card escolhido.
   -------------------------------------------------------------------- */
function initProjectsCarousel() {
  const carousel = document.querySelector('.js-carousel');
  if (!carousel) return;

  const sticky = carousel.querySelector('.js-carousel-sticky');
  const track = carousel.querySelector('.js-carousel-track');
  const slides = track ? [...track.querySelectorAll('.carousel__slide')] : [];
  const images = slides.map((slide) => slide.querySelector('img'));
  const dotsBox = carousel.querySelector('.js-carousel-dots');
  const prevBtn = carousel.querySelector('.js-carousel-prev');
  const nextBtn = carousel.querySelector('.js-carousel-next');
  const hoverLabel = document.querySelector('.hover-label');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!sticky || !slides.length) return;

  // Modo preso: pixels de avanço horizontal para cada pixel rolado na vertical
  const PIN_SPEED = 1.35;

  let pinned = false;
  let stickyTop = 0; // distância do painel preso ao topo da tela (altura do header)
  let maxX = 0; // deslocamento horizontal máximo
  let x = 0; // deslocamento horizontal atual
  let stops = []; // deslocamentos de parada, um por ponto da paginação
  let boxes = []; // { left, width } de cada slide dentro do trilho
  let active = -1;
  let pending = null; // ponto de destino de uma navegação (seta/ponto) em andamento
  let animId = null;
  let frameId = null;
  let measureId = null;
  let isNear = false; // carrossel perto da tela: libera o carregamento das imagens

  slides.forEach((slide, i) => slide.style.setProperty('--i', Math.min(i, 4)));

  const shouldPin = () =>
    !prefersReducedMotion && finePointer.matches && window.innerWidth >= 1000 && window.innerHeight >= 720;

  const nearestStop = (value) =>
    stops.reduce((best, stop, i) => (Math.abs(stop - value) < Math.abs(stops[best] - value) ? i : best), 0);

  /** Deslocamento horizontal: no modo preso vem da rolagem da página; no nativo, do trilho. */
  function readX() {
    if (!pinned) return track.scrollLeft;
    const traveled = stickyTop - carousel.getBoundingClientRect().top;
    return clamp(traveled * PIN_SPEED, 0, maxX);
  }

  /** Posição de rolagem da página que mostra o deslocamento x no modo preso. */
  const pageYFor = (offset) =>
    window.scrollY + carousel.getBoundingClientRect().top - stickyTop + offset / PIN_SPEED;

  function measure() {
    measureId = null;
    const pin = shouldPin();
    if (pin !== pinned) {
      cancelAnimation();
      track.scrollLeft = 0;
      pinned = pin;
      carousel.classList.toggle('carousel--pinned', pinned);
      track.style.transform = '';
      carousel.style.height = '';
    }

    boxes = slides.map((slide) => ({ left: slide.offsetLeft, width: slide.offsetWidth }));
    const origin = slides[0].offsetLeft; // = padding do trilho (alinha com o .container)
    const last = boxes[boxes.length - 1];

    if (pinned) {
      maxX = Math.max(0, last.left + last.width + origin - track.clientWidth);
      stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
      // Altura = painel + percurso: o painel fica preso enquanto a página rola essa distância
      carousel.style.height = `${Math.round(sticky.offsetHeight + maxX / PIN_SPEED)}px`;
    } else {
      maxX = track.scrollWidth - track.clientWidth;
    }

    // Os últimos slides param todos no fim do trilho: viram um único ponto
    stops = [];
    boxes.forEach((box) => {
      const stop = clamp(box.left - origin, 0, maxX);
      if (!stops.length || stop - stops[stops.length - 1] > 2) stops.push(stop);
    });

    if (dotsBox.children.length !== stops.length) buildDots();
    render();
  }

  const scheduleMeasure = () => {
    if (!measureId) measureId = requestAnimationFrame(measure);
  };

  const scheduleRender = () => {
    if (!frameId) frameId = requestAnimationFrame(render);
  };

  function buildDots() {
    dotsBox.replaceChildren(
      ...stops.map((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel__dot';
        dot.addEventListener('click', () => goTo(i));
        return dot;
      })
    );
    active = -1;
    applyLabels();
  }

  /** Move o trilho (modo preso) e atualiza efeitos, ponto ativo e setas. */
  function render() {
    frameId = null;
    x = readX();
    const view = track.clientWidth;
    if (pinned) track.style.transform = `translate3d(${(-x).toFixed(1)}px, 0, 0)`;

    boxes.forEach((box, i) => {
      const left = box.left - x;
      const seen = clamp((Math.min(left + box.width, view) - Math.max(left, 0)) / box.width, 0, 1);
      const shift = clamp((left + box.width / 2 - view / 2) / view, -1, 1);
      slides[i].style.setProperty('--v', (seen * seen * (3 - 2 * seen)).toFixed(3));
      slides[i].style.setProperty('--ox', `${(50 + shift * 50).toFixed(1)}%`);

      // Imagens "fora da tela" no eixo X: carrega as próximas antes de chegarem
      const img = images[i];
      if (isNear && img && img.loading === 'lazy' && left < view * 1.6) img.loading = 'eager';
    });

    if (pinned && pending !== null && Math.abs(x - stops[pending]) < 2) pending = null;

    const index = nearestStop(x);
    if (index !== active) {
      active = index;
      [...dotsBox.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
    }
    prevBtn.setAttribute('aria-disabled', String(x <= 2));
    nextBtn.setAttribute('aria-disabled', String(x >= maxX - 2));
  }

  /* ---- Navegação (setas e pontos) ----
     Modo preso: rola a página até a altura que mostra o card.
     Modo nativo: anima o scrollLeft do trilho. Durante a animação o snap fica desligado
     (.is-animating) e só é religado com o trilho parado numa posição de snap; religar
     no meio do caminho faz o navegador "puxar" o trilho para o slide mais próximo. */
  function stopAnimation() {
    if (animId) cancelAnimationFrame(animId);
    animId = null;
  }

  function finishAnimation() {
    animId = null;
    pending = null;
    track.classList.remove('is-animating');
  }

  // O usuário assumiu o controle (toque, trackpad): o scroll nativo e o snap seguem dali
  function cancelAnimation() {
    stopAnimation();
    finishAnimation();
  }

  function scrollTrackTo(target) {
    stopAnimation();
    const from = track.scrollLeft;
    const distance = target - from;

    if (prefersReducedMotion || Math.abs(distance) < 1) {
      track.scrollLeft = target;
      finishAnimation();
      return;
    }

    const duration = clamp(Math.abs(distance) * 0.8, 450, 900);
    const startTime = performance.now();
    track.classList.add('is-animating');

    const step = (now) => {
      const k = Math.min((now - startTime) / duration, 1);
      track.scrollLeft = from + distance * (1 - Math.pow(1 - k, 4));
      if (k < 1) animId = requestAnimationFrame(step);
      else finishAnimation();
    };
    animId = requestAnimationFrame(step);
  }

  function scrollPageTo(top) {
    if (lenis) lenis.scrollTo(top, { duration: 1.1 });
    else window.scrollTo({ top, behavior: 'smooth' });
  }

  function goTo(index) {
    const i = clamp(index, 0, stops.length - 1);
    pending = i;
    if (pinned) scrollPageTo(pageYFor(stops[i]));
    else scrollTrackTo(stops[i]);
  }

  // Próximo/anterior a partir do destino em andamento (cliques rápidos acumulam)
  function move(direction) {
    const from = pending !== null ? stops[pending] : x;
    let target = direction > 0 ? stops.length - 1 : 0;
    if (direction > 0) {
      const next = stops.findIndex((stop) => stop > from + 2);
      if (next !== -1) target = next;
    } else {
      for (let i = stops.length - 1; i >= 0; i--) {
        if (stops[i] < from - 2) {
          target = i;
          break;
        }
      }
    }
    goTo(target);
  }

  prevBtn.addEventListener('click', () => move(-1));
  nextBtn.addEventListener('click', () => move(1));

  /* ---- Arraste com o mouse (modo nativo; no toque o scroll nativo já resolve) ---- */
  let drag = null;
  let blockClick = false;

  track.addEventListener('pointerdown', (e) => {
    blockClick = false;
    if (pinned || e.pointerType !== 'mouse' || e.button !== 0) return;
    // Congela uma animação em andamento onde está (o snap continua desligado)
    stopAnimation();
    pending = null;
    drag = { id: e.pointerId, x: e.clientX, from: track.scrollLeft, moved: false };
  });

  track.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return; // abaixo disso é clique, não arraste
      drag.moved = true;
      track.setPointerCapture(drag.id);
      track.classList.add('is-dragging');
      window.getSelection()?.removeAllRanges();
      if (hoverLabel) hoverLabel.classList.remove('is-visible');
    }
    track.scrollLeft = drag.from - dx;
  });

  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { from, moved } = drag;
    drag = null;

    if (!moved) {
      // Clique durante uma animação: termina o caminho até o slide mais próximo
      if (track.classList.contains('is-animating')) goTo(nearestStop(track.scrollLeft));
      return;
    }

    blockClick = e.type === 'pointerup'; // soltar após arrastar não abre o link

    // Um arraste curto já avança um slide na direção do gesto
    const dragged = track.scrollLeft - from;
    let index = nearestStop(track.scrollLeft);
    if (index === nearestStop(from) && Math.abs(dragged) > 40) index += Math.sign(dragged);
    goTo(index); // liga .is-animating antes de soltar o arraste: o snap nunca religa no meio
    track.classList.remove('is-dragging');
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);

  track.addEventListener(
    'click',
    (e) => {
      if (!blockClick) return;
      blockClick = false;
      e.preventDefault();
      e.stopPropagation();
    },
    true
  );
  track.addEventListener('dragstart', (e) => e.preventDefault());

  /* ---- Trackpad, toque e teclado ---- */
  const isPinnedOnScreen = () => {
    const rect = carousel.getBoundingClientRect();
    return rect.top <= stickyTop + 1 && rect.bottom >= stickyTop + sticky.offsetHeight - 1;
  };

  track.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // vertical: a página rola normalmente
      e.stopPropagation(); // o Lenis cuida só da rolagem vertical
      if (!pinned) {
        cancelAnimation(); // horizontal no modo nativo: scroll nativo do trilho
        return;
      }
      // Horizontal no modo preso: vira rolagem da página, que move os cards
      if (!isPinnedOnScreen()) return;
      e.preventDefault();
      pending = null;
      const dy = e.deltaX / PIN_SPEED;
      if (lenis) lenis.scrollTo(lenis.targetScroll + dy);
      else window.scrollBy(0, dy);
    },
    { passive: false }
  );
  track.addEventListener('touchstart', () => !pinned && cancelAnimation(), { passive: true });

  // Qualquer rolagem do usuário no modo preso descarta o destino das setas
  window.addEventListener('wheel', () => pinned && (pending = null), { passive: true });

  track.addEventListener('keydown', (e) => {
    if (!pinned || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    e.preventDefault();
    move(e.key === 'ArrowRight' ? 1 : -1);
  });

  // Tab num link de um card fora da tela: leva a página até ele
  track.addEventListener('focusin', (e) => {
    if (!pinned) return;
    const slide = e.target.closest('.carousel__slide');
    const i = slides.indexOf(slide);
    if (i === -1) return;
    const left = boxes[i].left - x;
    if (left < 0 || left + boxes[i].width > track.clientWidth) goTo(Math.min(i, stops.length - 1));
  });

  track.addEventListener('scroll', scheduleRender, { passive: true });
  window.addEventListener('scroll', () => pinned && scheduleRender(), { passive: true });

  /* ---- Acessibilidade e idioma ---- */
  function applyLabels() {
    carousel.setAttribute('aria-roledescription', t('projects.carousel'));
    carousel.setAttribute('aria-label', t('projects.carouselLabel'));
    prevBtn.setAttribute('aria-label', t('projects.prev'));
    nextBtn.setAttribute('aria-label', t('projects.next'));
    slides.forEach((slide, i) =>
      slide.setAttribute('aria-label', `${i + 1} ${t('projects.slideOf')} ${slides.length}`)
    );
    [...dotsBox.children].forEach((dot, i) => {
      const title = slides[i].querySelector('h3');
      const name = title ? title.textContent.replace(/\s+/g, ' ').trim() : String(i + 1);
      dot.setAttribute('aria-label', `${t('projects.goTo')} ${name}`);
    });
  }
  document.addEventListener('portfolio:lang', applyLabels);

  /* ---- Entrada em cascata e medição ---- */
  watchVisibility(
    carousel,
    (visible) => {
      if (!visible || isNear) return;
      isNear = true;
      scheduleRender();
    },
    '400px 0px'
  );

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    carousel.classList.add('is-in');
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        carousel.classList.add('is-in');
        observer.disconnect();
      },
      { rootMargin: '0px 0px -15% 0px' }
    );
    observer.observe(carousel);
  }

  if ('ResizeObserver' in window) new ResizeObserver(scheduleMeasure).observe(track);
  window.addEventListener('resize', scheduleMeasure);
  if (finePointer.addEventListener) finePointer.addEventListener('change', scheduleMeasure);
  measure();
  applyLabels();
}

/* --------------------------------------------------------------------
   CONTATO — PONTOS COM HALO + CURSOR "VOCÊ"
   -------------------------------------------------------------------- */
function initContactCanvas() {
  const section = document.getElementById('contato');
  const dots = section && section.querySelector('.js-dots');
  const cursor = section && section.querySelector('.js-contact-cursor');
  if (!section || !dots) return;

  if (hasFinePointer && !prefersReducedMotion) {
    let queued = false;
    let px = 0;
    let py = 0;
    section.addEventListener('pointermove', (e) => {
      const r = section.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      dots.classList.add('is-active');
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        dots.style.setProperty('--mx', `${px}px`);
        dots.style.setProperty('--my', `${py}px`);
        dots.style.setProperty('--lx', `${px}px`);
        dots.style.setProperty('--ly', `${py}px`);
      });
    }, { passive: true });
    section.addEventListener('pointerleave', () => {
      dots.classList.remove('is-active');
      dots.style.removeProperty('--mx');
      dots.style.removeProperty('--my');
    });
  }

  if (!cursor || window.innerWidth < 1024) return;

  // Pontos do percurso em frações da seção (área do título e coluna esquerda)
  const waypoints = [
    { x: 0.62, y: 0.1, click: false },
    { x: 0.82, y: 0.2, click: true },
    { x: 0.55, y: 0.3, click: false },
    { x: 0.3, y: 0.58, click: true },
    { x: 0.08, y: 0.42, click: false },
    { x: 0.42, y: 0.72, click: true },
    { x: 0.7, y: 0.06, click: false }
  ];

  const state = { visible: false, started: false };
  let i = 0;
  let from = { x: 0, y: 0 };
  let to = { x: 0, y: 0 };
  let t0 = 0;
  let dur = 1200;
  let wait = 0;

  const pos = (wp) => ({ x: wp.x * section.offsetWidth, y: wp.y * section.offsetHeight });

  const place = (p) => {
    cursor.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
  };

  function tick(now) {
    if (!state.visible || now < wait) return;
    const p = clamp((now - t0) / dur, 0, 1);
    const e = easeInOutSine(p);
    place({ x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e });
    if (p < 1) return;

    if (waypoints[i].click) {
      cursor.classList.add('is-click');
      setTimeout(() => cursor.classList.remove('is-click'), 160);
    }
    from = to;
    i = (i + 1) % waypoints.length;
    to = pos(waypoints[i]);
    wait = now + rand(400, 900);
    t0 = wait;
    dur = rand(1400, 2200);
  }

  watchVisibility(section, (v) => {
    state.visible = v;
    if (!v || state.started) return;
    state.started = true;
    from = pos(waypoints[waypoints.length - 1]);
    to = pos(waypoints[0]);
    place(from);
    cursor.classList.add('is-visible');
    if (prefersReducedMotion) return;
    t0 = performance.now() + 400;
    wait = t0;
    ticker.add(tick);
  });
}

/* --------------------------------------------------------------------
   TABS — SEÇÃO FORMAÇÃO (com navegação por setas)
   -------------------------------------------------------------------- */
function initTabs() {
  const buttons = [...document.querySelectorAll('.tab-btn')];
  const panels = document.querySelectorAll('.tab-panel');

  const activate = (btn, focus) => {
    const prev = buttons.findIndex((b) => b.classList.contains('is-active'));
    const index = buttons.indexOf(btn);
    buttons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
      b.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const isTarget = panel.id === `tab-${btn.dataset.tab}`;
      panel.classList.toggle('is-active', isTarget);
      panel.hidden = !isTarget;
    });
    if (focus) btn.focus();
    if (index !== prev) {
      document.dispatchEvent(
        new CustomEvent('portfolio:tab', { detail: { tab: btn.dataset.tab, index, prev } })
      );
    }
  };

  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => activate(btn, false));
    btn.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = buttons[(index + 1) % buttons.length];
      if (e.key === 'ArrowLeft') next = buttons[(index - 1 + buttons.length) % buttons.length];
      if (e.key === 'Home') next = buttons[0];
      if (e.key === 'End') next = buttons[buttons.length - 1];
      if (next) {
        e.preventDefault();
        activate(next, true);
      }
    });
  });
}

/* --------------------------------------------------------------------
   VÍDEO DE FUNDO (Formação) — só baixa e toca quando a seção está na tela
   -------------------------------------------------------------------- */
function initBgVideo() {
  const section = document.querySelector('.js-bgvideo');
  if (!section) return;
  const video = section.querySelector('.js-bgvideo-video');
  const toggle = section.querySelector('.js-bgvideo-toggle');
  const icon = toggle.querySelector('i');
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  let userPaused = prefersReducedMotion || saveData;

  const load = () => {
    const source = video.querySelector('source[data-src]');
    if (!source) return;
    source.src = source.dataset.src;
    source.removeAttribute('data-src');
    video.load();
  };

  const sync = () => {
    const paused = video.paused;
    icon.className = `fa-solid ${paused ? 'fa-play' : 'fa-pause'}`;
    toggle.setAttribute('aria-label', t(paused ? 'education.bgPlay' : 'education.bgPause'));
  };

  const play = () => {
    load();
    const attempt = video.play();
    if (attempt) attempt.catch(sync);
  };

  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  document.addEventListener('portfolio:lang', sync);

  toggle.addEventListener('click', () => {
    userPaused = !video.paused;
    if (userPaused) video.pause();
    else play();
  });

  watchVisibility(section, (visible) => {
    if (visible && !userPaused) play();
    else if (!visible && !video.paused) video.pause();
  });

  sync();
}

/* --------------------------------------------------------------------
   FORMAÇÃO — CRACHÁ INTERATIVO
   Pêndulo amortecido: balança ao trocar de aba, pode ser arrastado
   e um toque avança para a próxima aba.
   -------------------------------------------------------------------- */
function initBadge() {
  const badge = document.querySelector('.js-idcard');
  if (!badge) return;
  const swing = badge.querySelector('.js-idcard-swing');
  const card = badge.querySelector('.js-idcard-card');
  const cred = badge.querySelector('.js-idcard-cred');
  const hook = badge.querySelector('.idcard__hook');
  const slides = [...badge.querySelectorAll('.idcard__slide')];
  const tabButtons = [...document.querySelectorAll('.tab-btn')];

  const STIFFNESS = 38; // força de retorno (1/s²)
  const DAMPING = 2.2; // atrito (1/s)
  const MAX_ANGLE = 32; // graus
  const animate = !prefersReducedMotion;

  let angle = 0;
  let velocity = 0;
  let last = 0;
  let running = false;
  let drag = null;

  const render = () => {
    swing.style.transform = `rotate(${angle.toFixed(2)}deg)`;
  };

  const stop = () => {
    running = false;
    ticker.remove(step);
  };

  function step(now) {
    const dt = Math.min((now - (last || now)) / 1000, 1 / 30);
    last = now;
    if (!drag) {
      velocity += (-STIFFNESS * angle - DAMPING * velocity) * dt;
      angle = clamp(angle + velocity * dt, -MAX_ANGLE, MAX_ANGLE);
      if (Math.abs(angle) < 0.03 && Math.abs(velocity) < 0.05) {
        angle = 0;
        velocity = 0;
        render();
        stop();
        return;
      }
    }
    render();
  }

  const start = () => {
    if (running || !animate) return;
    running = true;
    last = 0;
    ticker.add(step);
  };

  const kick = (impulse) => {
    if (!animate) return;
    velocity += impulse;
    start();
  };

  // Texto de ajuda conforme o movimento estiver ativo ou não
  const hint = badge.querySelector('.js-idcard-hint span');
  hint.setAttribute('data-i18n', animate ? 'education.badgeHint' : 'education.badgeHintStatic');
  hint.textContent = t(hint.getAttribute('data-i18n'));

  // Aba ativa → credencial correspondente no crachá
  document.addEventListener('portfolio:tab', ({ detail }) => {
    slides.forEach((s) => s.classList.toggle('is-active', s.dataset.slide === detail.tab));
    cred.classList.remove('is-stamp');
    void cred.offsetWidth; // reinicia a animação de "carimbo"
    cred.classList.add('is-stamp');
    kick(detail.index > detail.prev ? -45 : 45);
  });

  const nextTab = () => {
    const current = tabButtons.findIndex((b) => b.classList.contains('is-active'));
    tabButtons[(current + 1) % tabButtons.length].click();
  };

  // Arrastar (o ângulo segue o ponteiro em volta do gancho) e tocar
  const pointerAngle = (e) => {
    const r = hook.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - r.bottom;
    return (Math.atan2(-dx, dy) * 180) / Math.PI;
  };

  card.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      time: performance.now(),
      lastTime: performance.now(),
      offset: pointerAngle(e) - angle,
      moved: false
    };
    velocity = 0;
    card.setPointerCapture(e.pointerId);
    if (animate) {
      badge.classList.add('is-dragging');
      start();
    }
  });

  card.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
    if (!animate) return;
    const now = performance.now();
    const dt = Math.max((now - drag.lastTime) / 1000, 0.001);
    const target = clamp(pointerAngle(e) - drag.offset, -MAX_ANGLE, MAX_ANGLE);
    velocity = velocity * 0.6 + ((target - angle) / dt) * 0.4;
    angle = target;
    drag.lastTime = now;
  });

  const release = (e, cancelled) => {
    if (!drag || e.pointerId !== drag.id) return;
    const isTap = !cancelled && !drag.moved && performance.now() - drag.time < 450;
    drag = null;
    badge.classList.remove('is-dragging');
    velocity = clamp(velocity, -300, 300);
    start();
    if (isTap) nextTab();
  };

  card.addEventListener('pointerup', (e) => release(e, false));
  card.addEventListener('pointercancel', (e) => release(e, true));

  // Inclinação 3D + brilho seguindo o mouse
  if (hasFinePointer && animate) {
    card.addEventListener('pointermove', (e) => {
      if (drag) return;
      const r = card.getBoundingClientRect();
      const x = clamp((e.clientX - r.left) / r.width, 0, 1);
      const y = clamp((e.clientY - r.top) / r.height, 0, 1);
      card.classList.add('is-tilting');
      card.style.setProperty('--ry', `${((x - 0.5) * 14).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${((0.5 - y) * 10).toFixed(2)}deg`);
      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  }

  // Balança uma vez ao aparecer na tela
  let entered = false;
  watchVisibility(
    badge,
    (visible) => {
      if (!visible || entered) return;
      entered = true;
      kick(60);
    },
    '0px 0px -25% 0px'
  );

  initBadgeProgress(badge);
  initBadgeCourses(badge, kick);
}

/** Barras de progresso calculadas pelas datas (data-start / data-end). */
function initBadgeProgress(badge) {
  const items = [...badge.querySelectorAll('.js-idcard-progress')];

  const update = () => {
    const now = Date.now();
    items.forEach((el) => {
      const start = Date.parse(el.dataset.start);
      const end = Date.parse(el.dataset.end);
      const pct = Math.round(clamp((now - start) / (end - start), 0, 1) * 100);
      el.style.setProperty('--p', pct);
      el.querySelector('.idcard__pct').textContent =
        pct >= 100 ? t('education.badgeDone') : t('education.badgeProgress').replace('{n}', pct);
    });
  };

  update();
  document.addEventListener('portfolio:lang', update);
}

/** Cursos: contador, carimbos no crachá e o curso "em foco" ao passar o mouse/tocar. */
function initBadgeCourses(badge, kick) {
  const list = document.querySelector('.js-course-list');
  if (!list) return;
  const courses = [...list.querySelectorAll('.course')];
  const kicker = badge.querySelector('.js-course-kicker');
  const title = badge.querySelector('.js-course-title');
  const meta = badge.querySelector('.js-course-meta');
  const stampsWrap = badge.querySelector('.js-course-stamps');
  const count = document.querySelector('.js-course-count');
  const text = (el) => el.textContent.replace(/\s+/g, ' ').trim();
  let focused = null;

  const stamps = courses.map((course, i) => {
    course.style.setProperty('--i', i);
    const stamp = document.createElement('i');
    stamp.className = course.querySelector('.course__icon i').className;
    stampsWrap.append(stamp);
    return stamp;
  });

  if (count) count.textContent = courses.length;

  const render = () => {
    stamps.forEach((stamp, i) => stamp.classList.toggle('is-lit', courses[i] === focused));
    courses.forEach((course) => course.classList.toggle('is-lit', course === focused));
    if (focused) {
      kicker.textContent = t('education.badgeFocus');
      title.textContent = text(focused.querySelector('h3'));
      meta.textContent = text(focused.querySelector('.edu-item__meta'));
      return;
    }
    const platforms = new Set(
      courses.map((c) => text(c.querySelector('.edu-item__meta')).split(',')[0].trim())
    );
    kicker.textContent = t('education.tabCourses');
    title.textContent = t('education.badgeCourses').replace('{n}', courses.length);
    meta.textContent = [...platforms].join(' · ');
  };

  const focus = (course) => {
    if (focused === course) return;
    const prev = courses.indexOf(focused);
    focused = course;
    render();
    if (course) kick(courses.indexOf(course) > prev ? -12 : 12);
  };

  courses.forEach((course) => {
    course.addEventListener('pointerenter', () => focus(course));
    course.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && focused === course) focus(null);
    });
  });

  render();
  document.addEventListener('portfolio:lang', render);
}

/* --------------------------------------------------------------------
   FORMULÁRIO DE CONTATO (validação e feedback no cliente)
   -------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const fields = [...form.querySelectorAll('input, textarea')];

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      if (field.checkValidity()) field.removeAttribute('aria-invalid');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const invalid = fields.filter((field) => !field.value.trim() || !field.checkValidity());
    fields.forEach((field) => {
      if (invalid.includes(field)) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    });

    if (invalid.length) {
      feedback.textContent = t('form.invalid');
      feedback.className = 'form-feedback is-error';
      invalid[0].focus();
      return;
    }

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    feedback.textContent = t('form.success');
    feedback.className = 'form-feedback is-success';
    form.reset();
  });
}

/* --------------------------------------------------------------------
   BOTÃO VOLTAR AO TOPO
   -------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  btn.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    const home = document.getElementById('home');
    if (!home.hasAttribute('tabindex')) home.setAttribute('tabindex', '-1');
    home.focus({ preventScroll: true });
  });
}

})();
