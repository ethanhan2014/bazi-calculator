import type { EarthlyBranch, HeavenlyStem } from './types'
import { HIDDEN_STEMS_TABLE } from './constants'

export interface WeightedStem {
  stem: HeavenlyStem
  weight: number
}

export function getHiddenStems(branch: EarthlyBranch): WeightedStem[] {
  const entry = HIDDEN_STEMS_TABLE[branch]
  const result: WeightedStem[] = [{ stem: entry.primary, weight: 0.7 }]
  if (entry.secondary) result.push({ stem: entry.secondary, weight: 0.3 })
  if (entry.residual) result.push({ stem: entry.residual, weight: 0.1 })
  return result
}
