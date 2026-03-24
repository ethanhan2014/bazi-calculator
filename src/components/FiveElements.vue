<script setup lang="ts">
import { computed } from 'vue'
import type { FiveElementAnalysis, Element } from '../engine/types'

const props = defineProps<{
  analysis: FiveElementAnalysis
}>()

const elementConfig: { key: Element; label: string; barClass: string }[] = [
  { key: '金', label: '金', barClass: 'bg-gray-400' },
  { key: '木', label: '木', barClass: 'bg-jade' },
  { key: '水', label: '水', barClass: 'bg-water-blue' },
  { key: '火', label: '火', barClass: 'bg-fire-red' },
  { key: '土', label: '土', barClass: 'bg-earth-yellow' },
]

const maxCount = computed(() => {
  const values = Object.values(props.analysis.counts) as number[]
  return Math.max(...values, 1)
})

function barWidth(count: number): string {
  return `${(count / maxCount.value) * 100}%`
}
</script>

<template>
  <div class="border-2 border-gold/40 rounded-lg bg-rice-paper p-6">
    <h2 class="font-serif text-xl text-center text-zhu-red mb-5 tracking-wider">五行分析</h2>

    <!-- Bar chart -->
    <div class="space-y-3 mb-6">
      <div v-for="el in elementConfig" :key="el.key" class="flex items-center gap-3">
        <span class="w-6 text-right font-serif text-sm text-ink/70">{{ el.label }}</span>
        <div class="flex-1 bg-ink/5 rounded-full h-5 overflow-hidden">
          <div
            class="h-full rounded-full transition-all duration-500"
            :class="el.barClass"
            :style="{ width: barWidth(props.analysis.counts[el.key]) }"
          ></div>
        </div>
        <span class="w-10 text-sm text-ink/60 tabular-nums">
          {{ props.analysis.counts[el.key].toFixed(1) }}
        </span>
      </div>
    </div>

    <!-- Summary -->
    <div class="border-t border-gold/20 pt-4 space-y-2 text-sm">
      <p class="font-serif">
        <span class="text-ink/60">日主:</span>
        <span class="ml-2 font-bold">{{ props.analysis.dayMasterElement }}</span>
        <span class="ml-1">({{ props.analysis.dayMasterStrength }})</span>
      </p>
      <p class="font-serif">
        <span class="text-ink/60">喜用神:</span>
        <span class="ml-2 font-bold">
          {{ props.analysis.favorableElements[0] }}、{{ props.analysis.favorableElements[1] }}
        </span>
      </p>
    </div>
  </div>
</template>
