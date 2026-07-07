<script lang="ts" setup>
import { watch } from 'vue'
import { CurrencyDisplay, useCurrencyInput } from 'vue-currency-input'

const props = withDefaults(
  defineProps<{
    modelValue?: number | null
    min?: number
    max?: number
    placeholder?: string
  }>(),
  {
    modelValue: null,
    min: 0,
    max: 999999,
    placeholder: 'R$ 0,00',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: number | null]
}>()

const { inputRef, formattedValue, numberValue, setValue } = useCurrencyInput({
  locale: 'pt-BR',
  currency: 'BRL',
  currencyDisplay: CurrencyDisplay.hidden,
  hideCurrencySymbolOnFocus: true,
  hideGroupingSeparatorOnFocus: true,
  hideNegligibleDecimalDigitsOnFocus: true,
  autoDecimalDigits: false,
  useGrouping: true,
  accountingSign: false,
  valueRange: { min: props.min, max: props.max },
})

watch(
  () => props.modelValue,
  (value) => {
    if (value !== numberValue.value) {
      setValue(value ?? null)
    }
  },
  { immediate: true },
)

watch(numberValue, (value) => {
  emit('update:modelValue', value)
})
</script>

<template>
  <input
    ref="inputRef"
    :placeholder="placeholder"
    :value="formattedValue"
    class="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
  >
</template>
