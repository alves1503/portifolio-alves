# Projetos

## Alves.CRM — Atendimento inteligente com IA
Aplicação web de CRM para gerenciar atendimentos, conversas via WhatsApp, leads e reuniões. Possui autenticação e integração com a Evolution API. O agente baseado em GPT-4o mini responde dúvidas sobre serviços, qualifica leads e auxilia no agendamento de reuniões; quando não há informação suficiente, encaminha o atendimento para uma pessoa. Usa RAG com embeddings e uma base de conhecimento gerenciada pelo CRM, que permite cadastrar serviços e atualizar informações utilizadas pela IA. Leads e reuniões também podem ser gerenciados manualmente. Redis mantém o contexto das conversas. Tecnologias: Java, Spring Boot, React, MySQL, Redis, OpenAI API, Evolution API, RAG, embeddings e Docker. Repositório: https://github.com/alves1503/crm-alves.

## ALCHAT — Laboratório local de LLM
O ALCHAT (também escrito AlChat) é um laboratório de engenharia de IA criado pelo Henrique para estudar como um assistente de IA funciona por dentro. É um chat no estilo ChatGPT que roda o modelo Qwen3-0.6B localmente, direto na CPU. O objetivo não é ter a IA mais inteligente, e sim entender na prática o que acontece por trás das APIs de LLM; por isso o projeto cobre o caminho completo, da inferência ao treinamento. Destaques: inferência local com respostas em streaming, histórico de conversas persistente, RAG com documentos próprios, criação e preparação de datasets e fine-tuning com SFT e LoRA. Tecnologias: Python, Qwen3 (Qwen3-0.6B), RAG, SFT e LoRA. Repositório: github.com/alves1503/alchat.

## HALEN — Assistente pessoal de IA por voz
O HALEN é um assistente pessoal de IA criado pelo Henrique, inspirado no J.A.R.V.I.S., que conversa por voz ou por texto. Além de responder perguntas, ele executa tarefas reais do dia a dia: abre programas, abas e links (sempre com autorização do usuário), consulta hora e clima e guarda informações com memória semântica para manter o contexto entre as conversas. Destaques: conversa por voz com transcrição e síntese de fala (TTS), memória semântica para lembrar informações do usuário, execução de ações no Windows e no navegador sempre mediante autorização e arquitetura modular, com frontend, backend e integração com o sistema operacional separados, pensada para receber novas integrações, como o Notion. Tecnologias: TypeScript, React e OpenAI API (LLM, transcrição e TTS).

## Casa Forma — Experimente móveis no seu ambiente
O Casa Forma (também escrito Casaforma) é uma aplicação web criada pelo Henrique que ajuda o cliente a decidir a compra de móveis: ele envia uma foto do próprio ambiente e vê como os móveis do catálogo ficariam no espaço. Um painel administrativo permite gerenciar as fotos e o catálogo de produtos. A aplicação é dividida em frontend, API e banco de dados. Destaques: visualização de móveis do catálogo na foto do ambiente, painel administrativo para atualizar fotos e produtos, API REST com FastAPI e persistência em MySQL. Tecnologias: React, Python, FastAPI e MySQL. Repositório: github.com/alves1503/casa-forma.

## Agente de IA para WhatsApp — Qwen e n8n (experimental)
Projeto experimental para testar agentes de IA em um fluxo de atendimento via WhatsApp. Usa Qwen 3.6 Plus via Alibaba Cloud Model Studio, n8n para orquestrar ferramentas, Evolution API para comunicação, MySQL para consulta de produtos, RAG simples e Docker. O agente pode consultar dados e responder perguntas sobre produtos. O projeto também explora testes de segurança com prompt injection e instruções maliciosas. É um laboratório de aprendizado, não deve ser usado diretamente em produção sem melhorias de segurança, autenticação, tratamento de erros, gestão de credenciais, observabilidade e arquitetura. Repositório: https://lnkd.in/dXSfc4Qy.

## Chatbot inteligente para atendimento
Aplicação full-stack de atendimento automatizado com chat em tempo real, integração com Gemini API, catálogo de produtos em banco de dados e documentação Swagger. Tecnologias listadas: PHP, React, MySQL, Vite, Swagger, Gemini API e Docker. Repositório: github.com/alves1503/chat-product-php.

## Plataforma de gestão de denúncias
Projeto acadêmico em ASP.NET Core MVC para registro, acompanhamento e gestão de denúncias, com autenticação, controle por perfil e persistência em SQL Server via Entity Framework. Repositório: github.com/alves1503/sistema-denuncias.

## Conexão Editores
Plataforma front-end para conectar clientes e editores de vídeo, com páginas institucionais, cadastro e login. Repositório: github.com/alves1503/conexao-editores.

## Account — Simulador financeiro
Aplicação de terminal em Node.js para simular criação de conta, depósitos, saques e consultas de saldo, com armazenamento local em JSON. Repositório: github.com/alves1503/account.