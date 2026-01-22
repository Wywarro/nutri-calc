import type {
  Gender,
  PpmFormula,
  BmiResult,
  BmiCategory,
  MacroConfig,
  MacroResult,
  IdealBodyWeightResult,
  WaterResult,
} from '@/types'
import { BMI_THRESHOLDS, KCAL_PER_GRAM } from '@/constants'

export function useCalculations() {
  function calculateBmi(weight: number, heightCm: number): BmiResult {
    const heightM = heightCm / 100
    const value = weight / (heightM * heightM)
    const roundedValue = Math.round(value * 10) / 10

    let category: BmiCategory = 'normal'
    let categoryLabel = ''

    for (const threshold of BMI_THRESHOLDS) {
      if (roundedValue < threshold.max) {
        category = threshold.category
        categoryLabel = threshold.label
        break
      }
    }

    return {
      value: roundedValue,
      category,
      categoryLabel,
    }
  }

  function calculatePpmMifflin(
    weight: number,
    heightCm: number,
    age: number,
    gender: Gender,
  ): number {
    const base = 10 * weight + 6.25 * heightCm - 5 * age
    return gender === 'male' ? base + 5 : base - 161
  }

  function calculatePpmHarris(
    weight: number,
    heightCm: number,
    age: number,
    gender: Gender,
  ): number {
    if (gender === 'male') {
      return 66.5 + 13.75 * weight + 5.003 * heightCm - 6.775 * age
    }
    return 655.1 + 9.563 * weight + 1.85 * heightCm - 4.676 * age
  }

  function calculatePpm(
    weight: number,
    heightCm: number,
    age: number,
    gender: Gender,
    formula: PpmFormula,
  ): number {
    const ppm =
      formula === 'mifflin'
        ? calculatePpmMifflin(weight, heightCm, age, gender)
        : calculatePpmHarris(weight, heightCm, age, gender)
    return Math.round(ppm)
  }

  function calculateCpm(ppm: number, pal: number): number {
    return Math.round(ppm * pal)
  }

  function calculateMacros(
    targetEnergy: number,
    weight: number,
    config: MacroConfig,
    idealBodyWeight?: number,
  ): MacroResult {
    let proteinGrams: number
    if (config.proteinMethod === 'perKg') {
      const weightForProtein = idealBodyWeight ?? weight
      proteinGrams = Math.round(weightForProtein * config.proteinPerKg)
    } else {
      proteinGrams = Math.round((targetEnergy * (config.proteinPercent / 100)) / KCAL_PER_GRAM.protein)
    }
    const proteinKcal = proteinGrams * KCAL_PER_GRAM.protein

    let fatGrams: number
    if (config.fatMethod === 'percentEnergy') {
      fatGrams = Math.round((targetEnergy * (config.fatPercent / 100)) / KCAL_PER_GRAM.fat)
    } else {
      fatGrams = Math.round(weight * config.fatPerKg)
    }
    const fatKcal = fatGrams * KCAL_PER_GRAM.fat

    let carbGrams: number
    if (config.carbMethod === 'auto') {
      const remainingKcal = targetEnergy - proteinKcal - fatKcal
      carbGrams = Math.max(0, Math.round(remainingKcal / KCAL_PER_GRAM.carbs))
    } else {
      carbGrams = config.carbManualGrams
    }
    const carbKcal = carbGrams * KCAL_PER_GRAM.carbs

    const totalKcal = proteinKcal + fatKcal + carbKcal

    return {
      proteinGrams,
      proteinKcal,
      proteinPercent: Math.round((proteinKcal / totalKcal) * 100) || 0,
      fatGrams,
      fatKcal,
      fatPercent: Math.round((fatKcal / totalKcal) * 100) || 0,
      carbGrams,
      carbKcal,
      carbPercent: Math.round((carbKcal / totalKcal) * 100) || 0,
      fiberGrams: config.fiberGrams,
      totalKcal,
    }
  }

  function calculateIdealBodyWeight(
    weight: number,
    heightCm: number,
    gender: Gender,
  ): IdealBodyWeightResult {
    // Wzór Broca (zmodyfikowany)
    const brocaBase = heightCm - 100
    const broca = gender === 'male' ? brocaBase * 0.9 : brocaBase * 0.85

    // Wzór Devine'a
    const heightInches = heightCm / 2.54
    const devine =
      gender === 'male'
        ? 50 + 2.3 * (heightInches - 60)
        : 45.5 + 2.3 * (heightInches - 60)

    // Zakres BMI (18.5 - 24.9)
    const heightM = heightCm / 100
    const heightSquared = heightM * heightM
    const bmiRangeMin = 18.5 * heightSquared
    const bmiRangeMax = 24.9 * heightSquared

    // Oblicz różnicę (używamy średniej z Broca i Devine jako referencji)
    const avgIdealWeight = (broca + devine) / 2
    const difference = weight - avgIdealWeight
    const differencePercent = (difference / avgIdealWeight) * 100

    return {
      broca: Math.round(broca * 10) / 10,
      devine: Math.round(devine * 10) / 10,
      bmiRange: {
        min: Math.round(bmiRangeMin * 10) / 10,
        max: Math.round(bmiRangeMax * 10) / 10,
      },
      difference: Math.round(difference * 10) / 10,
      differencePercent: Math.round(differencePercent * 10) / 10,
    }
  }

  function calculateWaterIntake(cpm: number): WaterResult {
    // 1 ml H2O / 1 kcal CPM
    const total = cpm

    // 80% z napojów, zaokrąglone do 50 ml
    const fluids = Math.round((total * 0.8) / 50) * 50

    // 20% z pokarmów, zaokrąglone do 50 ml
    const food = Math.round((total * 0.2) / 50) * 50

    // Liczba szklanek (250 ml)
    const glasses = Math.round((fluids / 250) * 10) / 10

    return {
      total,
      fluids,
      food,
      glasses,
    }
  }

  return {
    calculateBmi,
    calculatePpm,
    calculateCpm,
    calculateMacros,
    calculateIdealBodyWeight,
    calculateWaterIntake,
  }
}
