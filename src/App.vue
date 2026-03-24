<script setup lang="ts">
import { useBazi } from './composables/useBazi'
import BirthInput from './components/BirthInput.vue'
import FourPillars from './components/FourPillars.vue'
import FiveElements from './components/FiveElements.vue'
import MajorFateCycles from './components/MajorFateCycles.vue'
import CurrentTransits from './components/CurrentTransits.vue'

const { year, month, day, hourBranchIndex, gender, earlyZi, result, calculate } = useBazi()

function onCalculate(data: { year: number; month: number; day: number; hourBranchIndex: number; gender: '男' | '女'; earlyZi: boolean }) {
  year.value = data.year
  month.value = data.month
  day.value = data.day
  hourBranchIndex.value = data.hourBranchIndex
  gender.value = data.gender
  earlyZi.value = data.earlyZi
  calculate()
}
</script>

<template>
  <div class="min-h-screen bg-rice-paper font-sans text-ink">
    <!-- Header -->
    <header class="text-center py-8 border-b-2 border-gold/30">
      <h1 class="font-serif text-4xl text-zhu-red tracking-widest">生辰八字命盘</h1>
      <p class="text-sm text-ink/50 mt-2 tracking-wider">四柱推命 · 五行分析 · 大运排盘</p>
    </header>

    <!-- Input -->
    <div class="max-w-4xl mx-auto px-4 py-6">
      <BirthInput @calculate="onCalculate" />
    </div>

    <!-- Results -->
    <div v-if="result" class="max-w-4xl mx-auto px-4 pb-12 space-y-8">
      <!-- Decorative divider -->
      <div class="flex items-center gap-4">
        <div class="flex-1 h-px bg-gold/30"></div>
        <span class="text-gold text-sm tracking-widest">命盘详解</span>
        <div class="flex-1 h-px bg-gold/30"></div>
      </div>

      <FourPillars :chart="result.chart" :ten-gods="result.tenGods" :nayin="result.nayin" />
      <FiveElements :analysis="result.fiveElements" />
      <MajorFateCycles :cycles="result.fateCycles" />
      <CurrentTransits v-if="result.transits" :transits="result.transits" />
    </div>

    <!-- Footer -->
    <footer class="text-center py-4 text-ink/30 text-xs border-t border-gold/10">
      生辰八字命盘 · 仅供参考
    </footer>
  </div>
</template>
