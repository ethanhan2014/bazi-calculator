const DEG_TO_RAD = Math.PI / 180
const CST_OFFSET_DAYS = 8 / 24

const SOLAR_TERM_LONGITUDES = [
  315, 330, 345, 0, 15, 30, 45, 60, 75, 90,
  105, 120, 135, 150, 165, 180, 195, 210, 225, 240,
  255, 270, 285, 300,
]

const MONTH_BOUNDARY_TERM_INDICES = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22]

const MONTH_BRANCH_INDICES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1]

const APPROXIMATE_MONTH_DAY: [number, number][] = [
  [2, 4],   // 0: Lichun 315°
  [2, 19],  // 1: Yushui 330°
  [3, 6],   // 2: Jingzhe 345°
  [3, 21],  // 3: Chunfen 0°
  [4, 5],   // 4: Qingming 15°
  [4, 20],  // 5: Guyu 30°
  [5, 6],   // 6: Lixia 45°
  [5, 21],  // 7: Xiaoman 60°
  [6, 6],   // 8: Mangzhong 75°
  [6, 21],  // 9: Xiazhi 90°
  [7, 7],   // 10: Xiaoshu 105°
  [7, 23],  // 11: Dashu 120°
  [8, 7],   // 12: Liqiu 135°
  [8, 23],  // 13: Chushu 150°
  [9, 8],   // 14: Bailu 165°
  [9, 23],  // 15: Qiufen 180°
  [10, 8],  // 16: Hanlu 195°
  [10, 23], // 17: Shuanjiang 210°
  [11, 7],  // 18: Lidong 225°
  [11, 22], // 19: Xiaoxue 240°
  [12, 7],  // 20: Daxue 255°
  [12, 22], // 21: Dongzhi 270°
  [1, 6],   // 22: Xiaohan 285° (next calendar year)
  [1, 20],  // 23: Dahan 300° (next calendar year)
]

function gregorianToJDE(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12)
  const y = year + 4800 - a
  const m = month + 12 * a - 3
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  )
}

function jdeToGregorian(jde: number): { year: number; month: number; day: number; fraction: number } {
  const z = Math.floor(jde + 0.5)
  const f = jde + 0.5 - z

  let a: number
  if (z < 2299161) {
    a = z
  } else {
    const alpha = Math.floor((z - 1867216.25) / 36524.25)
    a = z + 1 + alpha - Math.floor(alpha / 4)
  }

  const b = a + 1524
  const c = Math.floor((b - 122.1) / 365.25)
  const d = Math.floor(365.25 * c)
  const e = Math.floor((b - d) / 30.6001)

  const day = b - d - Math.floor(30.6001 * e)
  const month = e < 14 ? e - 1 : e - 13
  const year = month > 2 ? c - 4716 : c - 4715

  return { year, month, day, fraction: f }
}

function julianCentury(jde: number): number {
  return (jde - 2451545.0) / 36525.0
}

function solarLongitude(jde: number): number {
  const T = julianCentury(jde)
  const T2 = T * T

  const L0 = normalizeAngle(280.46646 + 36000.76983 * T + 0.0003032 * T2)
  const M = normalizeAngle(357.52911 + 35999.05029 * T - 0.0001537 * T2)
  const Mrad = M * DEG_TO_RAD

  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T2) * Math.sin(Mrad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad)

  const sunLon = L0 + C

  const omega = 125.04 - 1934.136 * T
  const omegaRad = omega * DEG_TO_RAD

  const apparent = sunLon - 0.00569 - 0.00478 * Math.sin(omegaRad)

  return normalizeAngle(apparent)
}

function numericalLongitudeRate(jde: number): number {
  const delta = 0.01
  const lon1 = solarLongitude(jde - delta)
  const lon2 = solarLongitude(jde + delta)
  let diff = lon2 - lon1
  if (diff > 180) diff -= 360
  if (diff < -180) diff += 360
  return diff / (2 * delta)
}

function normalizeAngle(angle: number): number {
  let result = angle % 360
  if (result < 0) result += 360
  return result
}

function angleDifference(target: number, current: number): number {
  let diff = target - current
  while (diff > 180) diff -= 360
  while (diff < -180) diff += 360
  return diff
}

function estimateInitialJDE(year: number, termIndex: number): number {
  const [month, day] = APPROXIMATE_MONTH_DAY[termIndex]
  const estimateYear = termIndex >= 22 ? year + 1 : year
  return gregorianToJDE(estimateYear, month, day)
}

function findSolarTermJDE(year: number, termIndex: number): number {
  const targetLongitude = SOLAR_TERM_LONGITUDES[termIndex]
  let jde = estimateInitialJDE(year, termIndex)

  for (let i = 0; i < 50; i++) {
    const currentLon = solarLongitude(jde)
    const diff = angleDifference(targetLongitude, currentLon)

    if (Math.abs(diff) < 0.0000001) break

    const rate = numericalLongitudeRate(jde)
    let correction = diff / rate

    if (Math.abs(correction) > 30) {
      correction = Math.sign(correction) * 30
    }

    jde += correction
  }

  return jde
}

export function getSolarTermDate(year: number, termIndex: number): Date {
  const jde = findSolarTermJDE(year, termIndex)
  const cstJde = jde + CST_OFFSET_DAYS
  const { year: gy, month: gm, day: gd, fraction } = jdeToGregorian(cstJde)

  const totalHours = fraction * 24
  const hours = Math.floor(totalHours)
  const totalMinutes = (totalHours - hours) * 60
  const minutes = Math.floor(totalMinutes)
  const seconds = Math.floor((totalMinutes - minutes) * 60)

  return new Date(Date.UTC(gy, gm - 1, gd, hours, minutes, seconds))
}

export function getSolarTermsForYear(year: number): Date[] {
  return SOLAR_TERM_LONGITUDES.map((_, index) => getSolarTermDate(year, index))
}

export function findMonthBranchIndex(date: Date): number {
  const year = date.getUTCFullYear()
  const boundaries = buildMonthBoundaries(year)

  for (let i = boundaries.length - 1; i >= 0; i--) {
    if (date >= boundaries[i].date) {
      return boundaries[i].branchIndex
    }
  }

  return boundaries[0].branchIndex
}

function buildMonthBoundaries(year: number): { date: Date; branchIndex: number }[] {
  const boundaries: { date: Date; branchIndex: number }[] = []

  boundaries.push({ date: getSolarTermDate(year - 1, 20), branchIndex: 0 })
  boundaries.push({ date: getSolarTermDate(year - 1, 22), branchIndex: 1 })

  for (let i = 0; i < MONTH_BOUNDARY_TERM_INDICES.length; i++) {
    const termIndex = MONTH_BOUNDARY_TERM_INDICES[i]
    const branchIndex = MONTH_BRANCH_INDICES[i]
    boundaries.push({ date: getSolarTermDate(year, termIndex), branchIndex })
  }

  boundaries.sort((a, b) => a.date.getTime() - b.date.getTime())

  return boundaries
}
