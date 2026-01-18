<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { useCalculatorStore } from '@/stores/calculator'

const store = useCalculatorStore()
</script>

<template>
  <header class="border-b bg-background">
    <div class="container mx-auto flex h-16 items-center justify-between px-4">
      <div class="flex items-center gap-2">
        <h1 class="text-xl font-bold">NutriCalc</h1>
        <span class="text-sm text-muted-foreground">Kalkulator Dietetyczny</span>
      </div>
      <Button variant="outline" size="sm" @click="store.reset"> Wyczysc dane </Button>
    </div>
  </header>
</template>
