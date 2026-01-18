<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useReportGenerator } from '@/composables/useReportGenerator'

const { reportText, canGenerateReport, copyToClipboard, copyStatus } = useReportGenerator()
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle class="flex items-center justify-between">
        <span>Raport</span>
        <Button
          v-if="canGenerateReport"
          :variant="copyStatus === 'success' ? 'default' : 'outline'"
          size="sm"
          @click="copyToClipboard"
        >
          <span v-if="copyStatus === 'idle'">Kopiuj do schowka</span>
          <span v-else-if="copyStatus === 'success'">Skopiowano!</span>
          <span v-else>Blad kopiowania</span>
        </Button>
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div v-if="canGenerateReport">
        <Textarea
          :model-value="reportText"
          readonly
          class="min-h-[400px] font-mono text-sm"
        />
      </div>
      <div v-else class="text-muted-foreground">
        Wprowadz wszystkie dane pacjenta, aby wygenerowac raport
      </div>
    </CardContent>
  </Card>
</template>
