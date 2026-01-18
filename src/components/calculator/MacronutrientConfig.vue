<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { useCalculatorStore } from '@/stores/calculator'
import type { ProteinMethod, FatMethod, CarbMethod } from '@/types'

const store = useCalculatorStore()
const { macroConfig, macroResult, energyResult } = storeToRefs(store)

const proteinMethod = computed({
  get: () => macroConfig.value.proteinMethod,
  set: (value: ProteinMethod) => store.updateMacroConfig({ proteinMethod: value }),
})

const proteinPerKg = computed({
  get: () => macroConfig.value.proteinPerKg.toString(),
  set: (value: string) => {
    const num = parseFloat(value)
    if (!isNaN(num)) store.updateMacroConfig({ proteinPerKg: num })
  },
})

const proteinPercent = computed({
  get: () => macroConfig.value.proteinPercent.toString(),
  set: (value: string) => {
    const num = parseInt(value, 10)
    if (!isNaN(num)) store.updateMacroConfig({ proteinPercent: num })
  },
})

const fatMethod = computed({
  get: () => macroConfig.value.fatMethod,
  set: (value: FatMethod) => store.updateMacroConfig({ fatMethod: value }),
})

const fatPercent = computed({
  get: () => macroConfig.value.fatPercent.toString(),
  set: (value: string) => {
    const num = parseInt(value, 10)
    if (!isNaN(num)) store.updateMacroConfig({ fatPercent: num })
  },
})

const fatPerKg = computed({
  get: () => macroConfig.value.fatPerKg.toString(),
  set: (value: string) => {
    const num = parseFloat(value)
    if (!isNaN(num)) store.updateMacroConfig({ fatPerKg: num })
  },
})

const carbMethod = computed({
  get: () => macroConfig.value.carbMethod,
  set: (value: CarbMethod) => store.updateMacroConfig({ carbMethod: value }),
})

const carbManualGrams = computed({
  get: () => macroConfig.value.carbManualGrams.toString(),
  set: (value: string) => {
    const num = parseInt(value, 10)
    if (!isNaN(num)) store.updateMacroConfig({ carbManualGrams: num })
  },
})

const fiberGrams = computed({
  get: () => macroConfig.value.fiberGrams.toString(),
  set: (value: string) => {
    const num = parseInt(value, 10)
    if (!isNaN(num)) store.updateMacroConfig({ fiberGrams: num })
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
            <Input
              v-if="proteinMethod === 'perKg'"
              v-model="proteinPerKg"
              type="number"
              min="0.5"
              max="3"
              step="0.1"
              class="w-24"
            />
            <Input
              v-else
              v-model="proteinPercent"
              type="number"
              min="5"
              max="40"
              step="1"
              class="w-24"
            />
            <span class="text-muted-foreground">
              {{ proteinMethod === 'perKg' ? 'g/kg' : '%' }}
            </span>
            <span v-if="macroResult" class="ml-auto text-sm text-muted-foreground">
              = {{ macroResult.proteinGrams }}g ({{ macroResult.proteinKcal }} kcal)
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
            <Input
              v-if="fatMethod === 'percentEnergy'"
              v-model="fatPercent"
              type="number"
              min="15"
              max="50"
              step="1"
              class="w-24"
            />
            <Input
              v-else
              v-model="fatPerKg"
              type="number"
              min="0.5"
              max="2"
              step="0.1"
              class="w-24"
            />
            <span class="text-muted-foreground">
              {{ fatMethod === 'percentEnergy' ? '%' : 'g/kg' }}
            </span>
            <span v-if="macroResult" class="ml-auto text-sm text-muted-foreground">
              = {{ macroResult.fatGrams }}g ({{ macroResult.fatKcal }} kcal)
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
            <Input
              v-model="carbManualGrams"
              type="number"
              min="0"
              max="600"
              step="10"
              class="w-24"
            />
            <span class="text-muted-foreground">g</span>
          </div>
          <div v-if="macroResult" class="text-sm text-muted-foreground">
            = {{ macroResult.carbGrams }}g ({{ macroResult.carbKcal }} kcal)
          </div>
        </div>

        <Separator />

        <!-- Fiber -->
        <div class="space-y-3">
          <Label class="text-base font-semibold">Blonnik</Label>
          <div class="flex items-center gap-2">
            <Input
              v-model="fiberGrams"
              type="number"
              min="15"
              max="50"
              step="1"
              class="w-24"
            />
            <span class="text-muted-foreground">g (min. 25g)</span>
          </div>
        </div>

        <Separator />

        <!-- Summary -->
        <div v-if="macroResult" class="rounded-lg bg-muted p-4">
          <div class="mb-3 text-sm font-semibold">Podsumowanie makroskladnikow</div>
          <div class="grid grid-cols-3 gap-4 text-center">
            <div>
              <div class="text-2xl font-bold text-blue-600">{{ macroResult.proteinGrams }}g</div>
              <div class="text-xs text-muted-foreground">Bialko ({{ macroResult.proteinPercent }}%)</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-yellow-600">{{ macroResult.fatGrams }}g</div>
              <div class="text-xs text-muted-foreground">Tluszcze ({{ macroResult.fatPercent }}%)</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-green-600">{{ macroResult.carbGrams }}g</div>
              <div class="text-xs text-muted-foreground">Weglowodany ({{ macroResult.carbPercent }}%)</div>
            </div>
          </div>
          <div class="mt-3 text-center text-sm text-muted-foreground">
            Suma: {{ macroResult.totalKcal }} kcal
          </div>
        </div>
      </div>
      <div v-else class="text-muted-foreground">
        Wprowadz dane pacjenta, aby skonfigurowac makroskladniki
      </div>
    </CardContent>
  </Card>
</template>
