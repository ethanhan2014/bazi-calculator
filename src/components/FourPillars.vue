<script setup lang="ts">
import type { BaziChart, TenGod } from '../engine/types'
import { getHiddenStems } from '../engine/hidden-stems'
import PillarCard from './PillarCard.vue'

const props = defineProps<{
  chart: BaziChart
  tenGods: Record<string, TenGod>
  nayin: { year: string; month: string; day: string; hour: string }
}>()

const pillars = [
  { key: 'year' as const, label: '年柱', tenGodKey: 'yearStem' },
  { key: 'month' as const, label: '月柱', tenGodKey: 'monthStem' },
  { key: 'day' as const, label: '日柱', tenGodKey: 'dayStem' },
  { key: 'hour' as const, label: '时柱', tenGodKey: 'hourStem' },
] as const
</script>

<template>
  <div>
    <h2 class="font-serif text-xl text-center text-zhu-red mb-5 tracking-wider">四柱命盘</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 justify-items-center">
      <PillarCard
        v-for="p in pillars"
        :key="p.key"
        :label="p.label"
        :stem="props.chart[p.key].stem"
        :branch="props.chart[p.key].branch"
        :hidden-stems="getHiddenStems(props.chart[p.key].branch)"
        :ten-god="props.tenGods[p.tenGodKey]"
        :nayin="props.nayin[p.key]"
        :is-day-master="p.key === 'day'"
      />
    </div>
  </div>
</template>
