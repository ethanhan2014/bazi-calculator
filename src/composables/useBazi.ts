import { ref } from 'vue'
import type { Gender, FullChart, TenGod, CurrentTransits, HeavenlyStem } from '../engine/types'
import { STEM_ELEMENT } from '../engine/constants'
import { calculateFourPillars, calculateYearPillar, calculateMonthPillar, calculateDayPillar } from '../engine/four-pillars'
import { countElements, calculateDayMasterStrength, determineFavorableElements } from '../engine/five-elements'
import { getTenGod } from '../engine/ten-gods'
import { calculateFateCycles } from '../engine/major-fate-cycles'
import { getNayin } from '../engine/nayin'

export function useBazi() {
  const year = ref<number>(1990)
  const month = ref<number>(1)
  const day = ref<number>(1)
  const hourBranchIndex = ref<number>(0)
  const gender = ref<Gender>('男')
  const earlyZi = ref<boolean>(false)
  const result = ref<FullChart | null>(null)

  function calculate() {
    const chart = calculateFourPillars(
      year.value, month.value, day.value, hourBranchIndex.value,
      hourBranchIndex.value === 0 ? earlyZi.value : undefined
    )

    const counts = countElements(chart)
    const dayMasterElement = STEM_ELEMENT[chart.day.stem]
    const dayMasterStrength = calculateDayMasterStrength(chart)
    const favorableElements = determineFavorableElements(dayMasterElement, dayMasterStrength)

    const tenGods: Record<string, TenGod> = {
      yearStem: getTenGod(chart.day.stem, chart.year.stem),
      monthStem: getTenGod(chart.day.stem, chart.month.stem),
      dayStem: getTenGod(chart.day.stem, chart.day.stem),
      hourStem: getTenGod(chart.day.stem, chart.hour.stem),
    }

    const nayin = {
      year: getNayin(chart.year.stem, chart.year.branch),
      month: getNayin(chart.month.stem, chart.month.branch),
      day: getNayin(chart.day.stem, chart.day.branch),
      hour: getNayin(chart.hour.stem, chart.hour.branch),
    }

    const birthDate = new Date(Date.UTC(year.value, month.value - 1, day.value))
    const fateCycles = calculateFateCycles(chart.year, chart.month, birthDate, gender.value)

    const transits = calculateTransits(chart.day.stem)

    result.value = {
      chart,
      fiveElements: { counts, dayMasterElement, dayMasterStrength, favorableElements },
      tenGods,
      fateCycles,
      nayin,
      transits,
    }
  }

  function calculateTransits(dayMasterStem: HeavenlyStem): CurrentTransits {
    const now = new Date()
    const todayUTC = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))

    const yearPillar = calculateYearPillar(todayUTC)
    const monthPillar = calculateMonthPillar(todayUTC)
    const dayPillar = calculateDayPillar(todayUTC)

    const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`

    return {
      year: {
        pillar: yearPillar,
        tenGod: getTenGod(dayMasterStem, yearPillar.stem),
        nayin: getNayin(yearPillar.stem, yearPillar.branch),
      },
      month: {
        pillar: monthPillar,
        tenGod: getTenGod(dayMasterStem, monthPillar.stem),
        nayin: getNayin(monthPillar.stem, monthPillar.branch),
      },
      day: {
        pillar: dayPillar,
        tenGod: getTenGod(dayMasterStem, dayPillar.stem),
        nayin: getNayin(dayPillar.stem, dayPillar.branch),
      },
      date: dateStr,
    }
  }

  return { year, month, day, hourBranchIndex, gender, earlyZi, result, calculate }
}
