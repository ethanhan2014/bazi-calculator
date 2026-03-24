import type { BaziChart, Element, ElementCount, Strength } from './types'
import { STEM_ELEMENT, SEASON_ELEMENT, getSeasonalScore, ELEMENT_GENERATES, ELEMENT_CONTROLS } from './constants'
import { getHiddenStems } from './hidden-stems'

export function countElements(chart: BaziChart): ElementCount {
  const counts: ElementCount = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 }
  const pillars = [chart.year, chart.month, chart.day, chart.hour]

  for (const pillar of pillars) {
    // Transparent stem: weight 1.0
    counts[STEM_ELEMENT[pillar.stem]] += 1.0
    // Hidden stems from branch
    for (const { stem, weight } of getHiddenStems(pillar.branch)) {
      counts[STEM_ELEMENT[stem]] += weight
    }
  }

  return counts
}

export function calculateDayMasterStrength(chart: BaziChart): Strength {
  const dmElement = STEM_ELEMENT[chart.day.stem]
  const seasonElement = SEASON_ELEMENT[chart.month.branch]

  // 1. Seasonal score
  let score = getSeasonalScore(dmElement, seasonElement)

  // 2. Support from all positions
  const pillars = [chart.year, chart.month, chart.day, chart.hour]
  for (const pillar of pillars) {
    const stemElement = STEM_ELEMENT[pillar.stem]
    if (isSupporting(stemElement, dmElement)) {
      score += 1.0
    }
    for (const { stem, weight } of getHiddenStems(pillar.branch)) {
      if (isSupporting(STEM_ELEMENT[stem], dmElement)) {
        score += weight
      }
    }
  }

  return score >= 3.0 ? '旺' : '弱'
}

function isSupporting(element: Element, dayMaster: Element): boolean {
  return element === dayMaster || ELEMENT_GENERATES[element] === dayMaster
}

function findGenerating(target: Element): Element {
  for (const [from, to] of Object.entries(ELEMENT_GENERATES)) {
    if (to === target) return from as Element
  }
  throw new Error(`No generating element found for ${target}`)
}

function findControlling(target: Element): Element {
  for (const [from, to] of Object.entries(ELEMENT_CONTROLS)) {
    if (to === target) return from as Element
  }
  throw new Error(`No controlling element found for ${target}`)
}

export function determineFavorableElements(dayMasterElement: Element, strength: Strength): [Element, Element] {
  if (strength === '弱') {
    // Need support: generating element (印星) + same element (比劫)
    const generating = findGenerating(dayMasterElement)
    return [generating, dayMasterElement]
  } else {
    // Need drain: element DM generates (食伤) + element that controls DM (官杀)
    const generated = ELEMENT_GENERATES[dayMasterElement]
    const controlling = findControlling(dayMasterElement)
    return [generated, controlling]
  }
}
