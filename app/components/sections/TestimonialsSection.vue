<script setup lang="ts">
const testimonials = [
  {
    quote: 'Em 30 dias rodando com a plataforma o custo por lead caiu 38% e o time comercial parou de improvisar follow-up. Pela primeira vez em 6 anos consigo prever o fechamento do mês na primeira semana.',
    author: 'Rafael Mendes',
    role: 'Diretor Comercial',
    company: 'Indústria de Embalagens',
  },
  {
    quote: 'Tinha WhatsApp em três celulares, leads em planilha e vendedor anotando proposta no caderno. A plataforma colocou tudo num painel só — minha taxa de conversão dobrou e parei de ter retrabalho na operação.',
    author: 'Camila Torres',
    role: 'Sócia-fundadora',
    company: 'Clínica de Estética',
  },
  {
    quote: 'O que me chamou atenção foi o agente de IA atendendo no fim de semana sem perder a mão. Lead entra sábado de madrugada, qualifica, agenda. Segunda de manhã o comercial só fecha.',
    author: 'Lucas Andrade',
    role: 'Head de Vendas',
    company: 'SaaS B2B',
  },
  {
    quote: 'O ROI ficou mensurável até o deal fechado. Cada lead carrega UTM, campanha e custo dentro do CRM — finalmente paro de discutir se o investimento em mídia valeu a pena.',
    author: 'Patrícia Lima',
    role: 'CEO',
    company: 'Distribuidora Atacadista',
  },
  {
    quote: 'Pulei a etapa de contratar uma agência e um gerente comercial. Em um único contrato vieram a plataforma, a estratégia, as campanhas e o treinamento do meu time. Operação rodando em 10 dias.',
    author: 'Thiago Ramos',
    role: 'Diretor',
    company: 'Imobiliária',
  },
  {
    quote: 'O disparo em massa via WhatsApp oficial mudou nosso jogo. Comunicação em escala sem risco de banimento, com relatório de entrega por número. A receita recorrente da carteira passada subiu 47%.',
    author: 'Bruno Cavalcanti',
    role: 'CEO',
    company: 'Escola de Cursos',
  },
  {
    quote: 'O setup foi mais rápido do que esperava. Em uma tarde importamos contatos, conectamos o WhatsApp e a primeira automação já estava rodando. Nada de "abre um chamado e espera duas semanas".',
    author: 'Marina Salgado',
    role: 'Sócia',
    company: 'Consultoria Tributária',
  },
  {
    quote: 'A diferença foi ter quem cuida da operação. Antes eu pagava ferramenta e ainda precisava operar; agora pago plataforma + serviço e foco em vender. Meu time comercial nunca trabalhou tão tranquilo.',
    author: 'Gabriel Furtado',
    role: 'CEO',
    company: 'Construtora',
  },
]
</script>

<template>
  <section class="py-20 sm:py-28">
    <!-- Credibility bar -->
    <div class="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
      <span class="flex items-center gap-1.5 text-center">
        <span class="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
        Ferramenta usada por empresas de e-commerce, serviços, indústria e educação
      </span>
    </div>

    <DesignTestimonials
      title="Depoimentos"
      :duration="7000"
      :testimonials="testimonials"
    />

    <div class="flex justify-center">
      <SectionCta />
    </div>
  </section>
</template>
