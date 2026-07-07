// FAQ de preço/implantação exibida e marcada (schema) apenas na home.
export type HomeFaqEntry = { question: string; answer: string }

export const homeFaq: HomeFaqEntry[] = [
  {
    question: 'Quanto custa a plataforma?',
    answer: 'Plano único e completo a partir de R$ 237/mês com 3 usuários inclusos: chat ao vivo, disparo em massa via WhatsApp oficial, automações, CRM, agentes de IA, chatbot, landing pages, Meta CAPI, relatórios e integrações. Usuários e volumes adicionais sob consulta. Sem fidelidade.',
  },
  {
    question: 'Tem trial gratuito?',
    answer: 'Sim. Solicite o teste pelo formulário e provisionamos sua conta de avaliação em até 24 horas úteis. Você experimenta a ferramenta com seus próprios dados antes de decidir.',
  },
  {
    question: 'Quanto tempo para começar a operar?',
    answer: 'Implantação em horas usando os templates prontos por vertical. Você importa contatos, conecta WhatsApp e ajusta os campos no checklist guiado. Se preferir, contrate o serviço de onboarding assistido — opcional, à parte.',
  },
  {
    question: 'Tem contrato de fidelidade?',
    answer: 'Não. Pagamento mensal sem multa. Cancele quando quiser.',
  },
  {
    question: 'Preciso de TI pra configurar?',
    answer: 'Não. Setup é guiado por checklist visual dentro do app: cada item leva direto pra tela que precisa configurar. WhatsApp, pixel, formulário, automação — tudo sem código.',
  },
  {
    question: 'Como funciona o suporte?',
    answer: 'Atendimento por WhatsApp e e-mail com SLA, Central de Ajuda dentro da plataforma.',
  },
  {
    question: 'A ferramenta é LGPD-ready?',
    answer: 'Sim. Dados hospedados em servidores no Brasil, criptografia em trânsito e em repouso, registros de consentimento e exportação de dados disponíveis no painel. Conformidade total com a LGPD.',
  },
]
