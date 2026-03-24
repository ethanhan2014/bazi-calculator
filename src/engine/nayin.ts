import type { HeavenlyStem, EarthlyBranch } from './types'
import { NAYIN_TABLE } from './constants'

export function getNayin(stem: HeavenlyStem, branch: EarthlyBranch): string {
  return NAYIN_TABLE[`${stem}${branch}`]
}
