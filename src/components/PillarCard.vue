<script setup lang="ts">
import type { HeavenlyStem, EarthlyBranch, Element } from '../engine/types'
import type { WeightedStem } from '../engine/hidden-stems'
import { STEM_ELEMENT, BRANCH_ELEMENT } from '../engine/constants'

defineProps<{
  label: string
  stem: HeavenlyStem
  branch: EarthlyBranch
  hiddenStems: WeightedStem[]
  tenGod: string
  nayin: string
  isDayMaster: boolean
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
  <div
    class="flex flex-col items-center border-2 rounded-lg bg-rice-paper px-4 py-5 min-w-[120px] transition-shadow hover:shadow-md"
    :class="isDayMaster ? 'border-zhu-red shadow-sm' : 'border-gold/40'"
  >
    <!-- Label -->
    <span class="text-xs font-serif tracking-wider text-ink/60 mb-2">{{ label }}</span>

    <!-- Day Master marker -->
    <span v-if="isDayMaster" class="text-[10px] text-zhu-red mb-1">日主</span>

    <!-- Ten God -->
    <span class="text-xs text-ink/50 mb-2">{{ tenGod }}</span>

    <!-- Heavenly Stem -->
    <span class="text-3xl font-serif leading-tight" :class="stemColor(stem)">{{ stem }}</span>

    <!-- Divider -->
    <div class="w-8 h-px bg-gold/30 my-2"></div>

    <!-- Earthly Branch -->
    <span class="text-3xl font-serif leading-tight" :class="branchColor(branch)">{{ branch }}</span>

    <!-- Hidden Stems -->
    <div class="mt-3 flex gap-1.5">
      <span
        v-for="hs in hiddenStems"
        :key="hs.stem"
        class="text-sm font-serif"
        :class="stemColor(hs.stem)"
        :title="`权重: ${hs.weight}`"
      >{{ hs.stem }}</span>
    </div>
    <span class="text-[10px] text-ink/40 mt-0.5">藏干</span>

    <!-- Nayin -->
    <div class="mt-3 text-xs text-ink/50 font-serif">{{ nayin }}</div>
  </div>
</template>
