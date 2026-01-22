<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LocalizedNumberInput } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { useCalculatorStore } from '@/stores/calculator'
import { formatPolishDisplay } from '@/lib/numberFormat'
import type { EnergyAdjustment } from '@/types'

const store = useCalculatorStore()
const { energyResult, energyAdjustment, patientData, waterResult } = storeToRefs(store)

const adjustmentType = computed({
  get: () => energyAdjustment.value.type,
  set: (value: EnergyAdjustment['type']) => {
    store.setEnergyAdjustment({ type: value, kcal: energyAdjustment.value.kcal })
  },
})

const adjustmentKcal = computed({
  get: () => energyAdjustment.value.kcal,
  set: (value: number | null) => {
    store.setEnergyAdjustment({
      type: energyAdjustment.value.type,
      kcal: value !== null ? Math.max(0, value) : 0,
    })
  },
})

const formulaLabel = computed(() => {
  return patientData.value.ppmFormula === 'mifflin' ? 'Mifflin-St Jeor' : 'Harris-Benedict'
})
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Zapotrzebowanie energetyczne</CardTitle>
    </CardHeader>
    <CardContent class="space-y-4">
      <div v-if="energyResult" class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div class="rounded-lg bg-muted p-3">
            <div class="text-sm text-muted-foreground">PPM ({{ formulaLabel }})</div>
            <div class="text-2xl font-bold">{{ formatPolishDisplay(energyResult.ppm, 0) }} kcal</div>
          </div>
          <div class="rounded-lg bg-muted p-3">
            <div class="text-sm text-muted-foreground">CPM (PPM x PAL)</div>
            <div class="text-2xl font-bold">{{ formatPolishDisplay(energyResult.cpm, 0) }} kcal</div>
          </div>
        </div>

        <Separator />

        <div class="space-y-3">
          <Label>Korekta energetyczna</Label>
          <RadioGroup v-model="adjustmentType" class="flex flex-wrap gap-4">
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="none" value="none" />
              <Label for="none" class="cursor-pointer">Brak</Label>
            </div>
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="deficit" value="deficit" />
              <Label for="deficit" class="cursor-pointer">Deficyt</Label>
            </div>
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="surplus" value="surplus" />
              <Label for="surplus" class="cursor-pointer">Nadwyzka</Label>
            </div>
          </RadioGroup>

          <div v-if="adjustmentType !== 'none'" class="flex items-center gap-2">
            <LocalizedNumberInput
              v-model="adjustmentKcal"
              :min="0"
              :max="2000"
              :decimals="0"
              class="w-32"
            />
            <span class="text-muted-foreground">kcal</span>
          </div>
        </div>

        <Separator />

        <div class="rounded-lg bg-primary/10 p-4">
          <div class="text-sm text-muted-foreground">Docelowe zapotrzebowanie</div>
          <div class="text-3xl font-bold text-primary">{{ formatPolishDisplay(energyResult.adjustedEnergy, 0) }} kcal</div>
          <div v-if="adjustmentType !== 'none'" class="text-sm text-muted-foreground">
            {{ adjustmentType === 'deficit' ? 'Deficyt' : 'Nadwyzka' }}: {{ formatPolishDisplay(energyAdjustment.kcal, 0) }} kcal
          </div>
        </div>

        <Separator />

        <div v-if="waterResult" class="space-y-3">
          <div class="text-sm font-medium">Zapotrzebowanie na wode (1 ml/kcal CPM)</div>
          <div class="grid grid-cols-2 gap-4">
            <div class="rounded-lg bg-blue-500/10 p-3">
              <div class="text-sm text-muted-foreground">Napoje (80%)</div>
              <div class="text-2xl font-bold text-blue-600">{{ formatPolishDisplay(waterResult.fluids, 0) }} ml</div>
              <div class="text-sm text-muted-foreground">{{ formatPolishDisplay(waterResult.glasses, 1) }} szklanek</div>
            </div>
            <div class="rounded-lg bg-muted p-3">
              <div class="text-sm text-muted-foreground">Z pokarmow (20%)</div>
              <div class="text-2xl font-bold">{{ formatPolishDisplay(waterResult.food, 0) }} ml</div>
            </div>
          </div>
          <div class="text-xs text-muted-foreground">
            Lacznie: {{ formatPolishDisplay(waterResult.total, 0) }} ml (szklanka = 250 ml)
          </div>
        </div>
      </div>
      <div v-else class="text-muted-foreground">
        Wprowadz wszystkie dane pacjenta, aby obliczyc zapotrzebowanie
      </div>
    </CardContent>
  </Card>
</template>
