<script setup lang="ts">
import { homeFaq } from '~/data/homeFaq'

const { brand } = useAppConfig()
const { target, isVisible } = useScrollReveal()
</script>

<template>
  <section id="faq" ref="target" class="py-20 sm:py-28">
    <div class="text-center transition-all duration-700" :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'">
      <h2 class="text-3xl font-black tracking-tight sm:text-4xl">
        Perguntas frequentes
      </h2>
      <p class="mt-4 text-lg text-muted-foreground">
        Tire suas dúvidas sobre a {{ brand.name }}.
      </p>
    </div>

    <div class="mx-auto mt-12 max-w-2xl">
      <Accordion type="single" collapsible class="w-full">
        <AccordionItem
          v-for="(faq, index) in homeFaq"
          :key="index"
          :value="`faq-${index}`"
        >
          <AccordionTrigger class="text-left text-base font-medium">
            {{ faq.question }}
          </AccordionTrigger>
          <AccordionContent class="text-muted-foreground leading-relaxed">
            {{ faq.answer }}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </section>
</template>
