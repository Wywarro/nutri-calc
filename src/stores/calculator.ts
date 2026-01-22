import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type {
  PatientData,
  MacroConfig,
  BmiResult,
  EnergyResult,
  MacroResult,
  EnergyAdjustment,
  IdealBodyWeightResult,
  WaterResult,
} from '@/types'
import { DEFAULT_PATIENT_DATA, DEFAULT_MACRO_CONFIG } from '@/constants'
import { useCalculations } from '@/composables/useCalculations'

export const useCalculatorStore = defineStore('calculator', () => {
  const {
    calculateBmi,
    calculatePpm,
    calculateCpm,
    calculateMacros,
    calculateIdealBodyWeight,
    calculateWaterIntake,
  } = useCalculations()

  const patientData = ref<PatientData>({ ...DEFAULT_PATIENT_DATA })
  const macroConfig = ref<MacroConfig>({ ...DEFAULT_MACRO_CONFIG })
  const energyAdjustment = ref<EnergyAdjustment>({ type: 'none', kcal: 0 })

  const isDataComplete = computed(() => {
    const { age, weight, height } = patientData.value
    return age !== null && weight !== null && height !== null && age > 0 && weight > 0 && height > 0
  })

  const bmiResult = computed<BmiResult | null>(() => {
    const { weight, height } = patientData.value
    if (weight === null || height === null || weight <= 0 || height <= 0) {
      return null
    }
    return calculateBmi(weight, height)
  })

  const ibwResult = computed<IdealBodyWeightResult | null>(() => {
    const { weight, height, gender } = patientData.value
    if (weight === null || height === null || weight <= 0 || height <= 0) {
      return null
    }
    return calculateIdealBodyWeight(weight, height, gender)
  })

  const energyResult = computed<EnergyResult | null>(() => {
    const { weight, height, age, gender, pal, ppmFormula } = patientData.value
    if (
      weight === null ||
      height === null ||
      age === null ||
      weight <= 0 ||
      height <= 0 ||
      age <= 0
    ) {
      return null
    }

    const ppm = calculatePpm(weight, height, age, gender, ppmFormula)
    const cpm = calculateCpm(ppm, pal)

    let adjustedEnergy = cpm
    if (energyAdjustment.value.type === 'deficit') {
      adjustedEnergy = cpm - energyAdjustment.value.kcal
    } else if (energyAdjustment.value.type === 'surplus') {
      adjustedEnergy = cpm + energyAdjustment.value.kcal
    }

    return {
      ppm,
      cpm,
      adjustedEnergy: Math.max(0, adjustedEnergy),
    }
  })

  const macroResult = computed<MacroResult | null>(() => {
    if (!energyResult.value || patientData.value.weight === null) {
      return null
    }
    return calculateMacros(
      energyResult.value.adjustedEnergy,
      patientData.value.weight,
      macroConfig.value,
      ibwResult.value?.devine,
    )
  })

  const waterResult = computed<WaterResult | null>(() => {
    if (!energyResult.value) {
      return null
    }
    return calculateWaterIntake(energyResult.value.cpm)
  })

  function updatePatientData(data: Partial<PatientData>) {
    patientData.value = { ...patientData.value, ...data }
  }

  function updateMacroConfig(config: Partial<MacroConfig>) {
    macroConfig.value = { ...macroConfig.value, ...config }
  }

  function setEnergyAdjustment(adjustment: EnergyAdjustment) {
    energyAdjustment.value = adjustment
  }

  function reset() {
    patientData.value = { ...DEFAULT_PATIENT_DATA }
    macroConfig.value = { ...DEFAULT_MACRO_CONFIG }
    energyAdjustment.value = { type: 'none', kcal: 0 }
  }

  return {
    patientData,
    macroConfig,
    energyAdjustment,
    isDataComplete,
    bmiResult,
    ibwResult,
    energyResult,
    macroResult,
    waterResult,
    updatePatientData,
    updateMacroConfig,
    setEnergyAdjustment,
    reset,
  }
})
