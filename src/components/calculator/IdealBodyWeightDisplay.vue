<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { useCalculatorStore } from '@/stores/calculator'
import { formatPolishDisplay } from '@/lib/numberFormat'
import { Info } from 'lucide-vue-next'

const store = useCalculatorStore()
const { ibwResult } = storeToRefs(store)

const differenceVariant = computed(() => {
  if (!ibwResult.value) return 'secondary'
  const diff = ibwResult.value.difference
  if (Math.abs(diff) <= 5) return 'default'
  if (diff > 0) return 'destructive'
  return 'secondary'
})

const differenceLabel = computed(() => {
  if (!ibwResult.value) return ''
  const diff = ibwResult.value.difference
  if (Math.abs(diff) <= 5) return 'W normie'
  if (diff > 0) return 'Powyżej normy'
  return 'Poniżej normy'
})

const formattedDifference = computed(() => {
  if (!ibwResult.value) return ''
  const diff = ibwResult.value.difference
  const sign = diff > 0 ? '+' : ''
  return sign + formatPolishDisplay(diff, 1)
})

const formattedDifferencePercent = computed(() => {
  if (!ibwResult.value) return ''
  const diffPercent = ibwResult.value.differencePercent
  const sign = diffPercent > 0 ? '+' : ''
  return sign + formatPolishDisplay(diffPercent, 0)
})
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Należna Masa Ciała</CardTitle>
    </CardHeader>
    <CardContent>
      <div v-if="ibwResult" class="space-y-4">
        <div class="grid gap-3">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-sm text-muted-foreground">Wzór Broca:</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info class="h-4 w-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p class="max-w-xs text-xs">
                      Prosty wzór: (wzrost - 100) × 0.85/0.90. Dobry dla praktycznego
                      zastosowania.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span class="font-semibold">{{ formatPolishDisplay(ibwResult.broca, 1) }} kg</span>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-sm text-muted-foreground">Wzór Devine'a:</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info class="h-4 w-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p class="max-w-xs text-xs">
                      Najczęściej używany w medycynie do dawkowania leków. Bardziej precyzyjny.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span class="font-semibold">{{ formatPolishDisplay(ibwResult.devine, 1) }} kg</span>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-sm text-muted-foreground">Zakres BMI:</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info class="h-4 w-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p class="max-w-xs text-xs">
                      Zdrowy zakres masy ciała oparty na BMI 18.5-24.9.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span class="font-semibold"
              >{{ formatPolishDisplay(ibwResult.bmiRange.min, 1) }} - {{ formatPolishDisplay(ibwResult.bmiRange.max, 1) }} kg</span
            >
          </div>
        </div>

        <Separator />

        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-sm font-medium">Różnica od normy:</span>
            <div class="flex items-center gap-2">
              <span class="font-semibold">
                {{ formattedDifference }} kg
              </span>
              <span class="text-sm text-muted-foreground">
                ({{ formattedDifferencePercent }}%)
              </span>
            </div>
          </div>
          <Badge :variant="differenceVariant" class="text-sm">
            {{ differenceLabel }}
          </Badge>
        </div>
      </div>
      <div v-else class="text-muted-foreground">
        Wprowadź masę ciała i wzrost, aby obliczyć należną masę ciała
      </div>
    </CardContent>
  </Card>
</template>
