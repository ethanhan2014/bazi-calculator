import { ref } from 'vue'
import type { Gender, FullChart, TenGod } from '../engine/types'
import { STEM_ELEMENT } from '../engine/constants'
import { calculateFourPillars } from '../engine/four-pillars'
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

    result.value = {
      chart,
      fiveElements: { counts, dayMasterElement, dayMasterStrength, favorableElements },
      tenGods,
      fateCycles,
      nayin,
    }
  }

  return { year, month, day, hourBranchIndex, gender, earlyZi, result, calculate }
}
