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
import type { ProteinMethod, FatMethod, CarbMethod } from '@/types'

const store = useCalculatorStore()
const { macroConfig, macroResult, energyResult } = storeToRefs(store)

const proteinMethod = computed({
  get: () => macroConfig.value.proteinMethod,
  set: (value: ProteinMethod) => store.updateMacroConfig({ proteinMethod: value }),
})

const proteinPerKg = computed({
  get: () => macroConfig.value.proteinPerKg,
  set: (value: number | null) => {
    if (value !== null) store.updateMacroConfig({ proteinPerKg: value })
  },
})

const proteinPercent = computed({
  get: () => macroConfig.value.proteinPercent,
  set: (value: number | null) => {
    if (value !== null) store.updateMacroConfig({ proteinPercent: value })
  },
})

const fatMethod = computed({
  get: () => macroConfig.value.fatMethod,
  set: (value: FatMethod) => store.updateMacroConfig({ fatMethod: value }),
})

const fatPercent = computed({
  get: () => macroConfig.value.fatPercent,
  set: (value: number | null) => {
    if (value !== null) store.updateMacroConfig({ fatPercent: value })
  },
})

const fatPerKg = computed({
  get: () => macroConfig.value.fatPerKg,
  set: (value: number | null) => {
    if (value !== null) store.updateMacroConfig({ fatPerKg: value })
  },
})

const carbMethod = computed({
  get: () => macroConfig.value.carbMethod,
  set: (value: CarbMethod) => store.updateMacroConfig({ carbMethod: value }),
})

const carbManualGrams = computed({
  get: () => macroConfig.value.carbManualGrams,
  set: (value: number | null) => {
    if (value !== null) store.updateMacroConfig({ carbManualGrams: value })
  },
})

const fiberGrams = computed({
  get: () => macroConfig.value.fiberGrams,
  set: (value: number | null) => {
    if (value !== null) store.updateMacroConfig({ fiberGrams: value })
  },
})
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Makroskladniki</CardTitle>
    </CardHeader>
    <CardContent class="space-y-6">
      <div v-if="energyResult" class="space-y-6">
        <!-- Protein -->
        <div class="space-y-3">
          <Label class="text-base font-semibold">Bialko</Label>
          <RadioGroup v-model="proteinMethod" class="flex gap-4">
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="protein-perkg" value="perKg" />
              <Label for="protein-perkg" class="cursor-pointer">g/kg nmc</Label>
            </div>
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="protein-percent" value="percentEnergy" />
              <Label for="protein-percent" class="cursor-pointer">% energii</Label>
            </div>
          </RadioGroup>
          <div class="flex items-center gap-2">
            <LocalizedNumberInput
              v-if="proteinMethod === 'perKg'"
              v-model="proteinPerKg"
              :min="0"
              :max="10"
              :decimals="1"
              class="w-24"
            />
            <LocalizedNumberInput
              v-else
              v-model="proteinPercent"
              :min="0"
              :max="100"
              :decimals="0"
              class="w-24"
            />
            <span class="text-muted-foreground">
              {{ proteinMethod === 'perKg' ? 'g/kg' : '%' }}
            </span>
            <span v-if="macroResult" class="ml-auto text-sm text-muted-foreground">
              = {{ formatPolishDisplay(macroResult.proteinGrams, 0) }}g ({{ formatPolishDisplay(macroResult.proteinKcal, 0) }} kcal)
            </span>
          </div>
        </div>

        <Separator />

        <!-- Fat -->
        <div class="space-y-3">
          <Label class="text-base font-semibold">Tluszcze</Label>
          <RadioGroup v-model="fatMethod" class="flex gap-4">
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="fat-percent" value="percentEnergy" />
              <Label for="fat-percent" class="cursor-pointer">% energii</Label>
            </div>
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="fat-perkg" value="perKg" />
              <Label for="fat-perkg" class="cursor-pointer">g/kg masy ciala</Label>
            </div>
          </RadioGroup>
          <div class="flex items-center gap-2">
            <LocalizedNumberInput
              v-if="fatMethod === 'percentEnergy'"
              v-model="fatPercent"
              :min="0"
              :max="100"
              :decimals="0"
              class="w-24"
            />
            <LocalizedNumberInput
              v-else
              v-model="fatPerKg"
              :min="0"
              :max="100"
              :decimals="1"
              class="w-24"
            />
            <span class="text-muted-foreground">
              {{ fatMethod === 'percentEnergy' ? '%' : 'g/kg' }}
            </span>
            <span v-if="macroResult" class="ml-auto text-sm text-muted-foreground">
              = {{ formatPolishDisplay(macroResult.fatGrams, 0) }}g ({{ formatPolishDisplay(macroResult.fatKcal, 0) }} kcal)
            </span>
          </div>
        </div>

        <Separator />

        <!-- Carbs -->
        <div class="space-y-3">
          <Label class="text-base font-semibold">Weglowodany</Label>
          <RadioGroup v-model="carbMethod" class="flex gap-4">
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="carb-auto" value="auto" />
              <Label for="carb-auto" class="cursor-pointer">Automatycznie (reszta energii)</Label>
            </div>
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="carb-manual" value="manual" />
              <Label for="carb-manual" class="cursor-pointer">Recznie</Label>
            </div>
          </RadioGroup>
          <div v-if="carbMethod === 'manual'" class="flex items-center gap-2">
            <LocalizedNumberInput
              v-model="carbManualGrams"
              :min="0"
              :max="600"
              :decimals="0"
              class="w-24"
            />
            <span class="text-muted-foreground">g</span>
          </div>
          <div v-if="macroResult" class="text-sm text-muted-foreground">
            = {{ formatPolishDisplay(macroResult.carbGrams, 0) }}g ({{ formatPolishDisplay(macroResult.carbKcal, 0) }} kcal)
          </div>
        </div>

        <Separator />

        <!-- Fiber -->
        <div class="space-y-3">
          <Label class="text-base font-semibold">Blonnik</Label>
          <div class="flex items-center gap-2">
            <LocalizedNumberInput
              v-model="fiberGrams"
              :min="0"
              :max="100"
              :decimals="0"
              class="w-24"
            />
            <span class="text-muted-foreground">g</span>
          </div>
        </div>

        <Separator />

        <!-- Summary -->
        <div v-if="macroResult" class="rounded-lg bg-muted p-4">
          <div class="mb-3 text-sm font-semibold">Podsumowanie makroskladnikow</div>
          <div class="grid grid-cols-3 gap-4 text-center">
            <div>
              <div class="text-2xl font-bold text-blue-600">{{ formatPolishDisplay(macroResult.proteinGrams, 0) }}g</div>
              <div class="text-xs text-muted-foreground">Bialko ({{ formatPolishDisplay(macroResult.proteinPercent, 0) }}%)</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-yellow-600">{{ formatPolishDisplay(macroResult.fatGrams, 0) }}g</div>
              <div class="text-xs text-muted-foreground">Tluszcze ({{ formatPolishDisplay(macroResult.fatPercent, 0) }}%)</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-green-600">{{ formatPolishDisplay(macroResult.carbGrams, 0) }}g</div>
              <div class="text-xs text-muted-foreground">Weglowodany ({{ formatPolishDisplay(macroResult.carbPercent, 0) }}%)</div>
            </div>
          </div>
          <div class="mt-3 text-center text-sm text-muted-foreground">
            Suma: {{ formatPolishDisplay(macroResult.totalKcal, 0) }} kcal
          </div>
        </div>
      </div>
      <div v-else class="text-muted-foreground">
        Wprowadz dane pacjenta, aby skonfigurowac makroskladniki
      </div>
    </CardContent>
  </Card>
</template>
