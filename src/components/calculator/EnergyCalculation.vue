<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { useCalculatorStore } from '@/stores/calculator'
import type { EnergyAdjustment } from '@/types'

const store = useCalculatorStore()
const { energyResult, energyAdjustment, patientData } = storeToRefs(store)

const adjustmentType = computed({
  get: () => energyAdjustment.value.type,
  set: (value: EnergyAdjustment['type']) => {
    store.setEnergyAdjustment({ type: value, kcal: energyAdjustment.value.kcal })
  },
})

const adjustmentKcal = computed({
  get: () => energyAdjustment.value.kcal.toString(),
  set: (value: string) => {
    const num = parseInt(value, 10)
    store.setEnergyAdjustment({
      type: energyAdjustment.value.type,
      kcal: isNaN(num) ? 0 : Math.max(0, num),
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
            <div class="text-2xl font-bold">{{ energyResult.ppm }} kcal</div>
          </div>
          <div class="rounded-lg bg-muted p-3">
            <div class="text-sm text-muted-foreground">CPM (PPM x PAL)</div>
            <div class="text-2xl font-bold">{{ energyResult.cpm }} kcal</div>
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
            <Input
              v-model="adjustmentKcal"
              type="number"
              min="0"
              max="2000"
              step="50"
              class="w-32"
            />
            <span class="text-muted-foreground">kcal</span>
          </div>
        </div>

        <Separator />

        <div class="rounded-lg bg-primary/10 p-4">
          <div class="text-sm text-muted-foreground">Docelowe zapotrzebowanie</div>
          <div class="text-3xl font-bold text-primary">{{ energyResult.adjustedEnergy }} kcal</div>
          <div v-if="adjustmentType !== 'none'" class="text-sm text-muted-foreground">
            {{ adjustmentType === 'deficit' ? 'Deficyt' : 'Nadwyzka' }}: {{ energyAdjustment.kcal }} kcal
          </div>
        </div>
      </div>
      <div v-else class="text-muted-foreground">
        Wprowadz wszystkie dane pacjenta, aby obliczyc zapotrzebowanie
      </div>
    </CardContent>
  </Card>
</template>
