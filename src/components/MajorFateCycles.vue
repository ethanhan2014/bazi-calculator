<script setup lang="ts">
import type { FateCycle, HeavenlyStem, Element } from '../engine/types'
import { STEM_ELEMENT } from '../engine/constants'

defineProps<{
  cycles: FateCycle[]
}>()

const elementColorClass: Record<Element, string> = {
  '金': 'text-gray-400',
  '木': 'text-jade',
  '水': 'text-water-blue',
  '火': 'text-fire-red',
  '土': 'text-earth-yellow',
}

function stemColor(stem: HeavenlyStem): string {
  return elementColorClass[STEM_ELEMENT[stem]]
}
</script>

<template>
  <div class="border-2 border-gold/40 rounded-lg bg-rice-paper p-6">
    <h2 class="font-serif text-xl text-center text-zhu-red mb-5 tracking-wider">大运</h2>

    <div class="overflow-x-auto">
      <div class="flex gap-3 min-w-max justify-center">
        <div
          v-for="(cycle, idx) in cycles"
          :key="idx"
          class="flex flex-col items-center border border-gold/30 rounded-lg px-4 py-3 min-w-[72px] bg-rice-paper hover:shadow-sm transition-shadow"
        >
          <!-- Starting age -->
          <span class="text-xs text-ink/50 mb-2">{{ cycle.startAge }}岁</span>

          <!-- Stem + Branch -->
          <span class="text-xl font-serif leading-tight" :class="stemColor(cycle.stem)">
            {{ cycle.stem }}
          </span>
          <span class="text-xl font-serif leading-tight text-ink/80 mt-0.5">
            {{ cycle.branch }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
