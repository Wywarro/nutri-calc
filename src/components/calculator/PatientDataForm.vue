<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input, LocalizedNumberInput } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useCalculatorStore } from '@/stores/calculator'
import { PAL_OPTIONS } from '@/constants'
import type { Gender, PpmFormula } from '@/types'

const store = useCalculatorStore()
const { patientData } = storeToRefs(store)

const name = computed({
  get: () => patientData.value.name,
  set: (value: string) => store.updatePatientData({ name: value }),
})

const age = computed({
  get: () => patientData.value.age,
  set: (value: number | null) => store.updatePatientData({ age: value }),
})

const weight = computed({
  get: () => patientData.value.weight,
  set: (value: number | null) => store.updatePatientData({ weight: value }),
})

const height = computed({
  get: () => patientData.value.height,
  set: (value: number | null) => store.updatePatientData({ height: value }),
})

const gender = computed({
  get: () => patientData.value.gender,
  set: (value: Gender) => store.updatePatientData({ gender: value }),
})

const pal = computed({
  get: () => patientData.value.pal.toString(),
  set: (value: string) => store.updatePatientData({ pal: parseFloat(value) }),
})

const ppmFormula = computed({
  get: () => patientData.value.ppmFormula,
  set: (value: PpmFormula) => store.updatePatientData({ ppmFormula: value }),
})
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Dane pacjenta</CardTitle>
    </CardHeader>
    <CardContent class="space-y-4">
      <div class="space-y-2">
        <Label for="name">Imie</Label>
        <Input id="name" v-model="name" placeholder="Imie pacjenta" />
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="space-y-2">
          <Label for="age">Wiek (lata)</Label>
          <LocalizedNumberInput
            id="age"
            v-model="age"
            :min="1"
            :max="120"
            :decimals="0"
            placeholder="30"
          />
        </div>
        <div class="space-y-2">
          <Label>Plec</Label>
          <RadioGroup v-model="gender" class="flex gap-4">
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="female" value="female" />
              <Label for="female" class="cursor-pointer">Kobieta</Label>
            </div>
            <div class="flex items-center space-x-2">
              <RadioGroupItem id="male" value="male" />
              <Label for="male" class="cursor-pointer">Mezczyzna</Label>
            </div>
          </RadioGroup>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="space-y-2">
          <Label for="weight">Masa ciala (kg)</Label>
          <LocalizedNumberInput
            id="weight"
            v-model="weight"
            :min="1"
            :max="500"
            :decimals="1"
            placeholder="60"
          />
        </div>
        <div class="space-y-2">
          <Label for="height">Wzrost (cm)</Label>
          <LocalizedNumberInput
            id="height"
            v-model="height"
            :min="50"
            :max="250"
            :decimals="0"
            placeholder="165"
          />
        </div>
      </div>

      <div class="space-y-2">
        <Label for="pal">Poziom aktywnosci fizycznej (PAL)</Label>
        <Select v-model="pal">
          <SelectTrigger id="pal">
            <SelectValue placeholder="Wybierz poziom aktywnosci" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem v-for="option in PAL_OPTIONS" :key="option.value" :value="option.value.toString()">
              {{ option.label }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div class="space-y-2">
        <Label>Wzor PPM</Label>
        <RadioGroup v-model="ppmFormula" class="flex gap-4">
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="mifflin" value="mifflin" />
            <Label for="mifflin" class="cursor-pointer">Mifflin-St Jeor</Label>
          </div>
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="harris" value="harris" />
            <Label for="harris" class="cursor-pointer">Harris-Benedict</Label>
          </div>
        </RadioGroup>
      </div>
    </CardContent>
  </Card>
</template>
