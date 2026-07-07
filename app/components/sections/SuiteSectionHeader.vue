<script setup lang="ts">
const { target, isVisible } = useScrollReveal()
</script>

<template>
  <section id="solucao" ref="target" class="py-20 sm:py-28 pb-0 sm:pb-0">
    <div class="text-center transition-all duration-700" :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'">
      <span class="text-sm font-medium text-primary-ink">A solução</span>
      <h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
        Uma suite whitelabel completa de autoatendimento, IA e vendas.
      </h2>
      <p class="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        Tudo que sua agência precisa para oferecer autoatendimento inteligente, IA conversacional e gestão comercial aos seus clientes. Seu cliente usa, você fatura.
      </p>
    </div>
  </section>
</template>
