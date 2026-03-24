import type { Pillar, Gender, FateCycle } from './types'
import { HEAVENLY_STEMS, EARTHLY_BRANCHES, STEM_POLARITY } from './constants'
import { getSolarTermsForYear } from './solar-terms'

export function calculateFateCycles(
  yearPillar: Pillar,
  monthPillar: Pillar,
  birthDate: Date,
  gender: Gender
): FateCycle[] {
  const yearStemPolarity = STEM_POLARITY[yearPillar.stem]

  const isForward = (gender === '男' && yearStemPolarity === '阳') ||
                    (gender === '女' && yearStemPolarity === '阴')

  const startAge = calculateStartAge(birthDate, isForward)

  const monthStemIdx = HEAVENLY_STEMS.indexOf(monthPillar.stem)
  const monthBranchIdx = EARTHLY_BRANCHES.indexOf(monthPillar.branch)

  const cycles: FateCycle[] = []
  for (let i = 0; i < 8; i++) {
    const direction = isForward ? (i + 1) : -(i + 1)
    const stemIdx = ((monthStemIdx + direction) % 10 + 10) % 10
    const branchIdx = ((monthBranchIdx + direction) % 12 + 12) % 12
    cycles.push({
      startAge: startAge + i * 10,
      stem: HEAVENLY_STEMS[stemIdx],
      branch: EARTHLY_BRANCHES[branchIdx],
    })
  }

  return cycles
}

function collectJieTerms(year: number): Date[] {
  const allTerms: Date[] = []
  for (const y of [year - 1, year, year + 1]) {
    const terms = getSolarTermsForYear(y)
    for (let i = 0; i < terms.length; i += 2) {
      allTerms.push(terms[i])
    }
  }
  allTerms.sort((a, b) => a.getTime() - b.getTime())
  return allTerms
}

function calculateStartAge(birthDate: Date, isForward: boolean): number {
  const year = birthDate.getUTCFullYear()
  const allTerms = collectJieTerms(year)
  const birthTime = birthDate.getTime()

  if (isForward) {
    const nextTerm = allTerms.find(t => t.getTime() > birthTime)
    if (!nextTerm) return 1
    const days = Math.abs(nextTerm.getTime() - birthTime) / (1000 * 60 * 60 * 24)
    return Math.max(1, Math.round(days / 3))
  }

  const prevTerms = allTerms.filter(t => t.getTime() <= birthTime)
  const prevTerm = prevTerms[prevTerms.length - 1]
  if (!prevTerm) return 1
  const days = Math.abs(birthTime - prevTerm.getTime()) / (1000 * 60 * 60 * 24)
  return Math.max(1, Math.round(days / 3))
}
