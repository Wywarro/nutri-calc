import type { PalOption, BmiCategory } from '@/types'

export const PAL_OPTIONS: PalOption[] = [
  {
    value: 1.2,
    label: '1.2 - Siedzący',
    description: 'Praca siedząca, brak aktywności fizycznej',
  },
  {
    value: 1.4,
    label: '1.4 - Mało aktywny',
    description: 'Praca siedząca, lekka aktywność 1-2x/tydzień',
  },
  {
    value: 1.6,
    label: '1.6 - Umiarkowanie aktywny',
    description: 'Praca mieszana lub aktywność 3-4x/tydzień',
  },
  {
    value: 1.75,
    label: '1.75 - Aktywny',
    description: 'Praca fizyczna lub aktywność 5-6x/tydzień',
  },
  {
    value: 2.0,
    label: '2.0 - Bardzo aktywny',
    description: 'Ciężka praca fizyczna lub intensywne treningi codziennie',
  },
  {
    value: 2.2,
    label: '2.2 - Ekstremalnie aktywny',
    description: 'Profesjonalny sport lub bardzo ciężka praca',
  },
]

export const BMI_THRESHOLDS: { max: number; category: BmiCategory; label: string }[] = [
  { max: 16.0, category: 'underweight-severe', label: 'Niedowaga ciężka' },
  { max: 17.0, category: 'underweight-moderate', label: 'Niedowaga umiarkowana' },
  { max: 18.5, category: 'underweight-mild', label: 'Niedowaga lekka' },
  { max: 25.0, category: 'normal', label: 'Prawidłowa masa ciała' },
  { max: 30.0, category: 'overweight', label: 'Nadwaga' },
  { max: 35.0, category: 'obese-class1', label: 'Otyłość I stopnia' },
  { max: 40.0, category: 'obese-class2', label: 'Otyłość II stopnia' },
  { max: Infinity, category: 'obese-class3', label: 'Otyłość III stopnia' },
]

export const KCAL_PER_GRAM = {
  protein: 4,
  carbs: 4,
  fat: 9,
} as const

export const DEFAULT_MACRO_CONFIG = {
  proteinMethod: 'perKg' as const,
  proteinPerKg: 1.2,
  proteinPercent: 15,
  fatMethod: 'percentEnergy' as const,
  fatPercent: 30,
  fatPerKg: 1.0,
  carbMethod: 'auto' as const,
  carbManualGrams: 250,
  fiberGrams: 25,
}

export const DEFAULT_PATIENT_DATA = {
  name: '',
  age: null,
  gender: 'female' as const,
  weight: null,
  height: null,
  pal: 1.4,
  ppmFormula: 'mifflin' as const,
}

export const BMI_CATEGORY_COLORS: Record<BmiCategory, string> = {
  'underweight-severe': 'bg-red-500',
  'underweight-moderate': 'bg-orange-500',
  'underweight-mild': 'bg-yellow-500',
  normal: 'bg-green-500',
  overweight: 'bg-yellow-500',
  'obese-class1': 'bg-orange-500',
  'obese-class2': 'bg-red-500',
  'obese-class3': 'bg-red-700',
}
