<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useCalculatorStore } from '@/stores/calculator'
import { BMI_CATEGORY_COLORS } from '@/constants'
import { formatPolishDisplay } from '@/lib/numberFormat'

const store = useCalculatorStore()
const { bmiResult } = storeToRefs(store)

const badgeClass = computed(() => {
  if (!bmiResult.value) return ''
  return BMI_CATEGORY_COLORS[bmiResult.value.category]
})

const badgeVariant = computed(() => {
  if (!bmiResult.value) return 'secondary'
  const category = bmiResult.value.category
  if (category === 'normal') return 'default'
  if (category.includes('obese') || category === 'underweight-severe') return 'destructive'
  return 'secondary'
})
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>BMI</CardTitle>
    </CardHeader>
    <CardContent>
      <div v-if="bmiResult" class="space-y-3">
        <div class="flex items-baseline gap-2">
          <span class="text-4xl font-bold">{{ formatPolishDisplay(bmiResult.value, 1) }}</span>
          <span class="text-muted-foreground">kg/m<sup>2</sup></span>
        </div>
        <Badge :variant="badgeVariant" class="text-sm">
          {{ bmiResult.categoryLabel }}
        </Badge>
      </div>
      <div v-else class="text-muted-foreground">
        Wprowadz mase ciala i wzrost, aby obliczyc BMI
      </div>
    </CardContent>
  </Card>
</template>
