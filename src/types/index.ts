export type Gender = 'male' | 'female'

export type PpmFormula = 'mifflin' | 'harris'

export interface PalOption {
  value: number
  label: string
  description: string
}

export interface PatientData {
  name: string
  age: number | null
  gender: Gender
  weight: number | null
  height: number | null
  pal: number
  ppmFormula: PpmFormula
}

export type BmiCategory =
  | 'underweight-severe'
  | 'underweight-moderate'
  | 'underweight-mild'
  | 'normal'
  | 'overweight'
  | 'obese-class1'
  | 'obese-class2'
  | 'obese-class3'

export interface BmiResult {
  value: number
  category: BmiCategory
  categoryLabel: string
}

export interface EnergyResult {
  ppm: number
  cpm: number
  adjustedEnergy: number
}

export type ProteinMethod = 'perKg' | 'percentEnergy'
export type FatMethod = 'percentEnergy' | 'perKg'
export type CarbMethod = 'auto' | 'manual'

export interface MacroConfig {
  proteinMethod: ProteinMethod
  proteinPerKg: number
  proteinPercent: number
  fatMethod: FatMethod
  fatPercent: number
  fatPerKg: number
  carbMethod: CarbMethod
  carbManualGrams: number
  fiberGrams: number
}

export interface MacroResult {
  proteinGrams: number
  proteinKcal: number
  proteinPercent: number
  fatGrams: number
  fatKcal: number
  fatPercent: number
  carbGrams: number
  carbKcal: number
  carbPercent: number
  fiberGrams: number
  totalKcal: number
}

export interface EnergyAdjustment {
  type: 'deficit' | 'surplus' | 'none'
  kcal: number
}

export interface IdealBodyWeightResult {
  broca: number
  devine: number
  bmiRange: {
    min: number
    max: number
  }
  difference: number
  differencePercent: number
}

export interface WaterResult {
  total: number
  fluids: number
  food: number
  glasses: number
}
