import { describe, it, expect } from 'vitest'
import { getTenGod } from '../../src/engine/ten-gods'

describe('ten gods', () => {
  // Day Master: 庚 (金, 阳)
  it('same element same polarity -> 比肩', () => {
    expect(getTenGod('庚', '庚')).toBe('比肩')
  })
  it('same element diff polarity -> 劫财', () => {
    expect(getTenGod('庚', '辛')).toBe('劫财')
  })
  it('generated element same polarity -> 食神', () => {
    expect(getTenGod('庚', '壬')).toBe('食神')
  })
  it('generated element diff polarity -> 伤官', () => {
    expect(getTenGod('庚', '癸')).toBe('伤官')
  })
  it('controlled element same polarity -> 偏财', () => {
    expect(getTenGod('庚', '甲')).toBe('偏财')
  })
  it('controlled element diff polarity -> 正财', () => {
    expect(getTenGod('庚', '乙')).toBe('正财')
  })
  it('controlling element same polarity -> 七杀', () => {
    expect(getTenGod('庚', '丙')).toBe('七杀')
  })
  it('controlling element diff polarity -> 正官', () => {
    expect(getTenGod('庚', '丁')).toBe('正官')
  })
  it('generating element same polarity -> 偏印', () => {
    expect(getTenGod('庚', '戊')).toBe('偏印')
  })
  it('generating element diff polarity -> 正印', () => {
    expect(getTenGod('庚', '己')).toBe('正印')
  })
})
