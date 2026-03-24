export type HeavenlyStem = '甲' | '乙' | '丙' | '丁' | '戊' | '己' | '庚' | '辛' | '壬' | '癸'
export type EarthlyBranch = '子' | '丑' | '寅' | '卯' | '辰' | '巳' | '午' | '未' | '申' | '酉' | '戌' | '亥'
export type Element = '金' | '木' | '水' | '火' | '土'
export type Polarity = '阳' | '阴'
export type Gender = '男' | '女'

export interface HiddenStemEntry {
  primary: HeavenlyStem
  secondary: HeavenlyStem | null
  residual: HeavenlyStem | null
}

export interface Pillar {
  stem: HeavenlyStem
  branch: EarthlyBranch
}

export interface BaziChart {
  year: Pillar
  month: Pillar
  day: Pillar
  hour: Pillar
}

export interface ElementCount {
  金: number
  木: number
  水: number
  火: number
  土: number
}

export type TenGod = '比肩' | '劫财' | '食神' | '伤官' | '偏财' | '正财' | '七杀' | '正官' | '偏印' | '正印'

export type Strength = '旺' | '弱'

export interface FiveElementAnalysis {
  counts: ElementCount
  dayMasterElement: Element
  dayMasterStrength: Strength
  favorableElements: [Element, Element]
}

export interface FateCycle {
  startAge: number
  stem: HeavenlyStem
  branch: EarthlyBranch
}

export interface TransitPillar {
  pillar: Pillar
  tenGod: TenGod
  nayin: string
}

export interface CurrentTransits {
  year: TransitPillar
  month: TransitPillar
  day: TransitPillar
  date: string
}

export interface FullChart {
  chart: BaziChart
  fiveElements: FiveElementAnalysis
  tenGods: Record<string, TenGod>
  fateCycles: FateCycle[]
  nayin: { year: string; month: string; day: string; hour: string }
  transits: CurrentTransits | null
}
