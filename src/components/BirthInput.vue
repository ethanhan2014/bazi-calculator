<script setup lang="ts">
import { ref, computed } from 'vue'

const emit = defineEmits<{
  calculate: [data: {
    year: number
    month: number
    day: number
    hourBranchIndex: number
    gender: '男' | '女'
    earlyZi: boolean
  }]
}>()

const year = ref(1990)
const month = ref(1)
const day = ref(1)
const hourBranchIndex = ref(0)
const gender = ref<'男' | '女'>('男')
const earlyZi = ref(false)

const yearError = computed(() => {
  if (year.value < 1900 || year.value > 2100) return '年份范围: 1900-2100'
  return ''
})

const daysInMonth = computed(() => new Date(year.value, month.value, 0).getDate())

const monthOptions = [
  { value: 1, label: '一月' },
  { value: 2, label: '二月' },
  { value: 3, label: '三月' },
  { value: 4, label: '四月' },
  { value: 5, label: '五月' },
  { value: 6, label: '六月' },
  { value: 7, label: '七月' },
  { value: 8, label: '八月' },
  { value: 9, label: '九月' },
  { value: 10, label: '十月' },
  { value: 11, label: '十一月' },
  { value: 12, label: '十二月' },
]

const hourOptions = [
  { value: 0, label: '子时 (23:00-01:00)' },
  { value: 1, label: '丑时 (01:00-03:00)' },
  { value: 2, label: '寅时 (03:00-05:00)' },
  { value: 3, label: '卯时 (05:00-07:00)' },
  { value: 4, label: '辰时 (07:00-09:00)' },
  { value: 5, label: '巳时 (09:00-11:00)' },
  { value: 6, label: '午时 (11:00-13:00)' },
  { value: 7, label: '未时 (13:00-15:00)' },
  { value: 8, label: '申时 (15:00-17:00)' },
  { value: 9, label: '酉时 (17:00-19:00)' },
  { value: 10, label: '戌时 (19:00-21:00)' },
  { value: 11, label: '亥时 (21:00-23:00)' },
]

const dayOptions = computed(() => {
  const days: number[] = []
  for (let i = 1; i <= daysInMonth.value; i++) {
    days.push(i)
  }
  return days
})

const isZiHour = computed(() => hourBranchIndex.value === 0)

const isValid = computed(() => {
  return year.value >= 1900 && year.value <= 2100
    && month.value >= 1 && month.value <= 12
    && day.value >= 1 && day.value <= daysInMonth.value
})

function clampDay() {
  if (day.value > daysInMonth.value) {
    day.value = daysInMonth.value
  }
}

function onSubmit() {
  if (!isValid.value) return
  emit('calculate', {
    year: year.value,
    month: month.value,
    day: day.value,
    hourBranchIndex: hourBranchIndex.value,
    gender: gender.value,
    earlyZi: earlyZi.value,
  })
}
</script>

<template>
  <div class="border-2 border-gold/40 rounded-lg bg-rice-paper p-6 shadow-sm">
    <h2 class="font-serif text-2xl text-center text-zhu-red mb-6 tracking-wider">输入生辰</h2>

    <form @submit.prevent="onSubmit" class="space-y-5">
      <!-- Year / Month / Day row -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <!-- Year -->
        <div>
          <label class="block text-sm font-serif text-ink/70 mb-1">出生年份</label>
          <input
            v-model.number="year"
            type="number"
            min="1900"
            max="2100"
            class="w-full border border-gold/40 rounded px-3 py-2 bg-rice-paper text-ink focus:outline-none focus:border-gold transition"
            @change="clampDay"
          />
          <p v-if="yearError" class="text-fire-red text-xs mt-1">{{ yearError }}</p>
        </div>

        <!-- Month -->
        <div>
          <label class="block text-sm font-serif text-ink/70 mb-1">出生月份</label>
          <select
            v-model.number="month"
            class="w-full border border-gold/40 rounded px-3 py-2 bg-rice-paper text-ink focus:outline-none focus:border-gold transition"
            @change="clampDay"
          >
            <option v-for="opt in monthOptions" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </div>

        <!-- Day -->
        <div>
          <label class="block text-sm font-serif text-ink/70 mb-1">出生日期</label>
          <select
            v-model.number="day"
            class="w-full border border-gold/40 rounded px-3 py-2 bg-rice-paper text-ink focus:outline-none focus:border-gold transition"
          >
            <option v-for="d in dayOptions" :key="d" :value="d">{{ d }}</option>
          </select>
        </div>
      </div>

      <!-- Hour -->
      <div>
        <label class="block text-sm font-serif text-ink/70 mb-1">出生时辰</label>
        <select
          v-model.number="hourBranchIndex"
          class="w-full border border-gold/40 rounded px-3 py-2 bg-rice-paper text-ink focus:outline-none focus:border-gold transition"
        >
          <option v-for="opt in hourOptions" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
      </div>

      <!-- Early/Late Zi radio -->
      <div v-if="isZiHour" class="flex items-center gap-6 pl-1">
        <span class="text-sm font-serif text-ink/70">子时区分:</span>
        <label class="flex items-center gap-1.5 cursor-pointer">
          <input
            type="radio"
            :value="true"
            v-model="earlyZi"
            class="accent-gold"
          />
          <span class="text-sm">早子时 (23:00-00:00)</span>
        </label>
        <label class="flex items-center gap-1.5 cursor-pointer">
          <input
            type="radio"
            :value="false"
            v-model="earlyZi"
            class="accent-gold"
          />
          <span class="text-sm">晚子时 (00:00-01:00)</span>
        </label>
      </div>

      <!-- Gender -->
      <div class="flex items-center gap-6 pl-1">
        <span class="text-sm font-serif text-ink/70">性别:</span>
        <label class="flex items-center gap-1.5 cursor-pointer">
          <input type="radio" value="男" v-model="gender" class="accent-gold" />
          <span class="text-sm">男</span>
        </label>
        <label class="flex items-center gap-1.5 cursor-pointer">
          <input type="radio" value="女" v-model="gender" class="accent-gold" />
          <span class="text-sm">女</span>
        </label>
      </div>

      <!-- Submit -->
      <div class="text-center pt-2">
        <button
          type="submit"
          :disabled="!isValid"
          class="px-8 py-2.5 bg-gold text-rice-paper font-serif text-lg tracking-widest rounded
                 hover:bg-gold/90 disabled:opacity-40 disabled:cursor-not-allowed
                 transition shadow-sm border border-gold/60"
        >
          排盘
        </button>
      </div>
    </form>
  </div>
</template>
