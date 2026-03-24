import type { Pillar, BaziChart, HeavenlyStem } from './types'
import { HEAVENLY_STEMS, EARTHLY_BRANCHES, FIVE_TIGERS_MONTH, FIVE_RATS_HOUR } from './constants'
import { getSolarTermDate, findMonthBranchIndex } from './solar-terms'

export function calculateYearPillar(date: Date): Pillar {
  let year = date.getUTCFullYear()
  const lichun = getSolarTermDate(year, 0)
  if (date.getTime() < lichun.getTime()) {
    year -= 1
  }
  const stemIdx = (year - 4 + 6000) % 10
  const branchIdx = (year - 4 + 6000) % 12
  return { stem: HEAVENLY_STEMS[stemIdx], branch: EARTHLY_BRANCHES[branchIdx] }
}

export function calculateMonthPillar(date: Date): Pillar {
  const yearPillar = calculateYearPillar(date)
  const yearStemIdx = HEAVENLY_STEMS.indexOf(yearPillar.stem)
  const monthBranchIdx = findMonthBranchIndex(date)

  const monthStemStart = FIVE_TIGERS_MONTH[yearStemIdx]
  const monthOffset = (monthBranchIdx - 2 + 12) % 12
  const monthStemIdx = (monthStemStart + monthOffset) % 10

  return { stem: HEAVENLY_STEMS[monthStemIdx], branch: EARTHLY_BRANCHES[monthBranchIdx] }
}

export function calculateDayPillar(date: Date): Pillar {
  const jdn = gregorianToJDN(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate())

  // Reference: 1984-05-18 = 壬子日 (stem=壬(8), branch=子(0))
  // Verified against multiple authoritative 万年历 sources
  const refJDN = gregorianToJDN(1984, 5, 18)
  const refStemIdx = 8  // 壬
  const refBranchIdx = 0 // 子

  const dayDiff = jdn - refJDN
  const stemIdx = ((refStemIdx + dayDiff) % 10 + 10) % 10
  const branchIdx = ((refBranchIdx + dayDiff) % 12 + 12) % 12

  return { stem: HEAVENLY_STEMS[stemIdx], branch: EARTHLY_BRANCHES[branchIdx] }
}

function gregorianToJDN(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12)
  const y = year + 4800 - a
  const m = month + 12 * a - 3
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045
}

export function calculateHourPillar(hourBranchIdx: number, dayStem: HeavenlyStem): Pillar {
  const dayStemIdx = HEAVENLY_STEMS.indexOf(dayStem)
  const hourStemStart = FIVE_RATS_HOUR[dayStemIdx]
  const hourStemIdx = (hourStemStart + hourBranchIdx) % 10
  return { stem: HEAVENLY_STEMS[hourStemIdx], branch: EARTHLY_BRANCHES[hourBranchIdx] }
}

export function calculateFourPillars(
  year: number, month: number, day: number,
  hourBranchIdx: number, _earlyZi?: boolean
): BaziChart {
  const date = new Date(Date.UTC(year, month - 1, day))

  const yearPillar = calculateYearPillar(date)
  const monthPillar = calculateMonthPillar(date)
  const dayPillar = calculateDayPillar(date)
  const hourPillar = calculateHourPillar(hourBranchIdx, dayPillar.stem)

  return { year: yearPillar, month: monthPillar, day: dayPillar, hour: hourPillar }
}
