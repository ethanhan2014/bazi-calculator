<script setup lang="ts">
import type { CurrentTransits, HeavenlyStem, EarthlyBranch, Element } from '../engine/types'
import { STEM_ELEMENT, BRANCH_ELEMENT } from '../engine/constants'

defineProps<{
  transits: CurrentTransits
}>()

const elementColorClass: Record<Element, string> = {
  '金': 'text-gray-400',
  '木': 'text-jade',
  '水': 'text-water-blue',
  '火': 'text-fire-red',
  '土': 'text-earth-yellow',
}

function stemColor(s: HeavenlyStem): string {
  return elementColorClass[STEM_ELEMENT[s]]
}

function branchColor(b: EarthlyBranch): string {
  return elementColorClass[BRANCH_ELEMENT[b]]
}
</script>

<template>
  <div>
    <!-- Section title -->
    <div class="flex items-center gap-4 mb-4">
      <div class="flex-1 h-px bg-gold/30"></div>
      <span class="text-gold text-sm tracking-widest font-serif">流年流月流日</span>
      <div class="flex-1 h-px bg-gold/30"></div>
    </div>

    <p class="text-center text-xs text-ink/40 mb-4">{{ transits.date }} · 十神相对日主</p>

    <div class="grid grid-cols-3 gap-4 max-w-lg mx-auto">
      <!-- 流年 -->
      <div class="flex flex-col items-center border border-gold/30 rounded-lg bg-rice-paper px-3 py-4">
        <span class="text-xs font-serif text-ink/60 tracking-wider mb-1">流年</span>
        <span class="text-[10px] text-ink/40 mb-2">{{ transits.year.tenGod }}</span>
        <span class="text-2xl font-serif leading-tight" :class="stemColor(transits.year.pillar.stem)">
          {{ transits.year.pillar.stem }}
        </span>
        <div class="w-6 h-px bg-gold/20 my-1.5"></div>
        <span class="text-2xl font-serif leading-tight" :class="branchColor(transits.year.pillar.branch)">
          {{ transits.year.pillar.branch }}
        </span>
        <span class="text-[10px] text-ink/40 mt-2">{{ transits.year.nayin }}</span>
      </div>

      <!-- 流月 -->
      <div class="flex flex-col items-center border border-gold/30 rounded-lg bg-rice-paper px-3 py-4">
        <span class="text-xs font-serif text-ink/60 tracking-wider mb-1">流月</span>
        <span class="text-[10px] text-ink/40 mb-2">{{ transits.month.tenGod }}</span>
        <span class="text-2xl font-serif leading-tight" :class="stemColor(transits.month.pillar.stem)">
          {{ transits.month.pillar.stem }}
        </span>
        <div class="w-6 h-px bg-gold/20 my-1.5"></div>
        <span class="text-2xl font-serif leading-tight" :class="branchColor(transits.month.pillar.branch)">
          {{ transits.month.pillar.branch }}
        </span>
        <span class="text-[10px] text-ink/40 mt-2">{{ transits.month.nayin }}</span>
      </div>

      <!-- 流日 -->
      <div class="flex flex-col items-center border border-gold/30 rounded-lg bg-rice-paper px-3 py-4">
        <span class="text-xs font-serif text-ink/60 tracking-wider mb-1">流日</span>
        <span class="text-[10px] text-ink/40 mb-2">{{ transits.day.tenGod }}</span>
        <span class="text-2xl font-serif leading-tight" :class="stemColor(transits.day.pillar.stem)">
          {{ transits.day.pillar.stem }}
        </span>
        <div class="w-6 h-px bg-gold/20 my-1.5"></div>
        <span class="text-2xl font-serif leading-tight" :class="branchColor(transits.day.pillar.branch)">
          {{ transits.day.pillar.branch }}
        </span>
        <span class="text-[10px] text-ink/40 mt-2">{{ transits.day.nayin }}</span>
      </div>
    </div>
  </div>
</template>
