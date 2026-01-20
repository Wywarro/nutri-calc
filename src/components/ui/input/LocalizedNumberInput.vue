<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { ref, watch } from 'vue'
import { cn } from '@/lib/utils'
import {
  parsePolishNumber,
  formatPolishNumber,
  isValidPolishNumberInput
} from '@/lib/numberFormat'

const props = withDefaults(
  defineProps<{
    modelValue?: number | null
    min?: number
    max?: number
    decimals?: number
    placeholder?: string
    disabled?: boolean
    class?: HTMLAttributes['class']
  }>(),
  {
    modelValue: null,
    decimals: 0,
    disabled: false
  }
)

const emits = defineEmits<{
  (e: 'update:modelValue', payload: number | null): void
}>()

// Internal display value (Polish formatted string)
const displayValue = ref<string>('')
// Track if input is currently focused (being edited)
const isFocused = ref<boolean>(false)

// Initialize display value from modelValue
watch(
  () => props.modelValue,
  (newValue) => {
    // Don't override user's input while they're typing
    if (isFocused.value) {
      return
    }

    if (newValue !== null && newValue !== undefined) {
      // Format with decimals when not focused (e.g., initial load or external update)
      displayValue.value = formatPolishNumber(newValue, props.decimals).replace(/\s/g, '')
    } else {
      displayValue.value = ''
    }
  },
  { immediate: true }
)

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  let value = target.value

  // Reject dots immediately - replace with comma
  if (value.includes('.')) {
    value = value.replace(/\./g, '')
    target.value = value
    displayValue.value = value
    return
  }

  // Validate input format
  if (!isValidPolishNumberInput(value)) {
    // Revert to previous valid value
    target.value = displayValue.value
    return
  }

  displayValue.value = value

  // Parse and emit number
  const parsed = parsePolishNumber(value)
  emits('update:modelValue', parsed)
}

function handleBlur() {
  isFocused.value = false

  // Apply min/max constraints and format with thousand separators
  let value = props.modelValue

  if (value !== null && value !== undefined) {
    // Apply min constraint
    if (props.min !== undefined && value < props.min) {
      value = props.min
      emits('update:modelValue', value)
    }

    // Apply max constraint
    if (props.max !== undefined && value > props.max) {
      value = props.max
      emits('update:modelValue', value)
    }

    // Format with thousand separators and decimal places
    displayValue.value = formatPolishNumber(value, props.decimals)
  } else {
    displayValue.value = ''
  }
}

function handleFocus() {
  isFocused.value = true

  // Remove thousand separators and decimal formatting for easier editing
  if (displayValue.value) {
    // Parse the current value and convert to integer representation
    const parsed = parsePolishNumber(displayValue.value)
    if (parsed !== null) {
      // Show just the number without decimal formatting
      displayValue.value = parsed.toString().replace('.', ',')
    }
  }
}
</script>

<template>
  <input
    v-model="displayValue"
    type="text"
    inputmode="decimal"
    data-slot="input"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="
      cn(
        'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
        'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
        props.class
      )
    "
    @input="handleInput"
    @blur="handleBlur"
    @focus="handleFocus"
  />
</template>
