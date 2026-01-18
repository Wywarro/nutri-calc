<script setup lang="ts">
import PatientDataForm from '@/components/calculator/PatientDataForm.vue'
import BmiDisplay from '@/components/calculator/BmiDisplay.vue'
import IdealBodyWeightDisplay from '@/components/calculator/IdealBodyWeightDisplay.vue'
import EnergyCalculation from '@/components/calculator/EnergyCalculation.vue'
import MacronutrientConfig from '@/components/calculator/MacronutrientConfig.vue'
import ReportGenerator from '@/components/calculator/ReportGenerator.vue'
</script>

<template>
  <div class="container mx-auto px-4 py-6">
    <div class="grid gap-6 lg:grid-cols-2">
      <!-- Left column: Input -->
      <div class="space-y-6">
        <PatientDataForm />
        <MacronutrientConfig />
      </div>

      <!-- Right column: Results -->
      <div class="space-y-6">
        <BmiDisplay />
        <IdealBodyWeightDisplay />
        <EnergyCalculation />
        <ReportGenerator />
      </div>
    </div>
  </div>
</template>
