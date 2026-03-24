import type { HeavenlyStem, EarthlyBranch, Element, Polarity, HiddenStemEntry } from './types'

export const HEAVENLY_STEMS: HeavenlyStem[] = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸']
export const EARTHLY_BRANCHES: EarthlyBranch[] = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥']

export const STEM_ELEMENT: Record<HeavenlyStem, Element> = {
  '甲': '木', '乙': '木', '丙': '火', '丁': '火', '戊': '土',
  '己': '土', '庚': '金', '辛': '金', '壬': '水', '癸': '水',
}

export const BRANCH_ELEMENT: Record<EarthlyBranch, Element> = {
  '子': '水', '丑': '土', '寅': '木', '卯': '木', '辰': '土', '巳': '火',
  '午': '火', '未': '土', '申': '金', '酉': '金', '戌': '土', '亥': '水',
}

export const STEM_POLARITY: Record<HeavenlyStem, Polarity> = {
  '甲': '阳', '乙': '阴', '丙': '阳', '丁': '阴', '戊': '阳',
  '己': '阴', '庚': '阳', '辛': '阴', '壬': '阳', '癸': '阴',
}

export const HIDDEN_STEMS_TABLE: Record<EarthlyBranch, HiddenStemEntry> = {
  '子': { primary: '癸', secondary: null, residual: null },
  '丑': { primary: '己', secondary: '癸', residual: '辛' },
  '寅': { primary: '甲', secondary: '丙', residual: '戊' },
  '卯': { primary: '乙', secondary: null, residual: null },
  '辰': { primary: '戊', secondary: '乙', residual: '癸' },
  '巳': { primary: '丙', secondary: '庚', residual: '戊' },
  '午': { primary: '丁', secondary: '己', residual: null },
  '未': { primary: '己', secondary: '丁', residual: '乙' },
  '申': { primary: '庚', secondary: '壬', residual: '戊' },
  '酉': { primary: '辛', secondary: null, residual: null },
  '戌': { primary: '戊', secondary: '辛', residual: '丁' },
  '亥': { primary: '壬', secondary: '甲', residual: null },
}

// 五虎遁月: year stem index -> stem index of 寅 month
export const FIVE_TIGERS_MONTH: number[] = [2, 4, 6, 8, 0, 2, 4, 6, 8, 0]

// 五鼠遁时: day stem index -> stem index of 子 hour
export const FIVE_RATS_HOUR: number[] = [0, 2, 4, 6, 8, 0, 2, 4, 6, 8]

export const ELEMENT_GENERATES: Record<Element, Element> = {
  '木': '火', '火': '土', '土': '金', '金': '水', '水': '木',
}

export const ELEMENT_CONTROLS: Record<Element, Element> = {
  '木': '土', '土': '水', '水': '火', '火': '金', '金': '木',
}

export const NAYIN_TABLE: Record<string, string> = {
  '甲子': '海中金', '乙丑': '海中金', '丙寅': '炉中火', '丁卯': '炉中火',
  '戊辰': '大林木', '己巳': '大林木', '庚午': '路旁土', '辛未': '路旁土',
  '壬申': '剑锋金', '癸酉': '剑锋金', '甲戌': '山头火', '乙亥': '山头火',
  '丙子': '涧下水', '丁丑': '涧下水', '戊寅': '城头土', '己卯': '城头土',
  '庚辰': '白蜡金', '辛巳': '白蜡金', '壬午': '杨柳木', '癸未': '杨柳木',
  '甲申': '泉中水', '乙酉': '泉中水', '丙戌': '屋上土', '丁亥': '屋上土',
  '戊子': '霹雳火', '己丑': '霹雳火', '庚寅': '松柏木', '辛卯': '松柏木',
  '壬辰': '长流水', '癸巳': '长流水', '甲午': '砂石金', '乙未': '砂石金',
  '丙申': '山下火', '丁酉': '山下火', '戊戌': '平地木', '己亥': '平地木',
  '庚子': '壁上土', '辛丑': '壁上土', '壬寅': '金箔金', '癸卯': '金箔金',
  '甲辰': '覆灯火', '乙巳': '覆灯火', '丙午': '天河水', '丁未': '天河水',
  '戊申': '大驿土', '己酉': '大驿土', '庚戌': '钗钏金', '辛亥': '钗钏金',
  '壬子': '桑柘木', '癸丑': '桑柘木', '甲寅': '大溪水', '乙卯': '大溪水',
  '丙辰': '沙中土', '丁巳': '沙中土', '戊午': '天上火', '己未': '天上火',
  '庚申': '石榴木', '辛酉': '石榴木', '壬戌': '大海水', '癸亥': '大海水',
}

export const SEASON_ELEMENT: Record<EarthlyBranch, Element> = {
  '寅': '木', '卯': '木', '辰': '土', '巳': '火', '午': '火', '未': '土',
  '申': '金', '酉': '金', '戌': '土', '亥': '水', '子': '水', '丑': '土',
}

export function getSeasonalScore(dayMasterElement: Element, seasonElement: Element): number {
  if (dayMasterElement === seasonElement) return 3
  if (ELEMENT_GENERATES[seasonElement] === dayMasterElement) return 1
  if (ELEMENT_GENERATES[dayMasterElement] === seasonElement) return 0
  if (ELEMENT_CONTROLS[dayMasterElement] === seasonElement) return -1
  return -2
}
