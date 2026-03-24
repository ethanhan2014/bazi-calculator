import type { HeavenlyStem, TenGod } from './types'
import { STEM_ELEMENT, STEM_POLARITY, ELEMENT_GENERATES, ELEMENT_CONTROLS } from './constants'

export function getTenGod(dayMaster: HeavenlyStem, target: HeavenlyStem): TenGod {
  const dmElement = STEM_ELEMENT[dayMaster]
  const tElement = STEM_ELEMENT[target]
  const samePol = STEM_POLARITY[dayMaster] === STEM_POLARITY[target]

  if (dmElement === tElement) return samePol ? '比肩' : '劫财'
  if (ELEMENT_GENERATES[dmElement] === tElement) return samePol ? '食神' : '伤官'
  if (ELEMENT_CONTROLS[dmElement] === tElement) return samePol ? '偏财' : '正财'
  if (ELEMENT_CONTROLS[tElement] === dmElement) return samePol ? '七杀' : '正官'
  return samePol ? '偏印' : '正印'
}
