import { describe, it, expect } from 'vitest'
import { calculateFateCycles } from '../../src/engine/major-fate-cycles'
import type { Pillar, Gender } from '../../src/engine/types'

describe('major fate cycles', () => {
  it('calculates 8 fate cycles', () => {
    const yearPillar: Pillar = { stem: '己', branch: '巳' }
    const monthPillar: Pillar = { stem: '丁', branch: '丑' }
    const birthDate = new Date(Date.UTC(1990, 0, 27))
    const gender: Gender = '男'

    const cycles = calculateFateCycles(yearPillar, monthPillar, birthDate, gender)
    expect(cycles).toHaveLength(8)
  })

  it('male + yin year -> backward direction', () => {
    const yearPillar: Pillar = { stem: '己', branch: '巳' }
    const monthPillar: Pillar = { stem: '丁', branch: '丑' }
    const birthDate = new Date(Date.UTC(1990, 0, 27))
    const gender: Gender = '男'

    const cycles = calculateFateCycles(yearPillar, monthPillar, birthDate, gender)
    // Male + 阴 year -> backward (逆排)
    // Backward from 丁丑: 丙子
    expect(cycles[0].stem).toBe('丙')
    expect(cycles[0].branch).toBe('子')
  })

  it('female + yin year -> forward direction', () => {
    const yearPillar: Pillar = { stem: '己', branch: '巳' }
    const monthPillar: Pillar = { stem: '丁', branch: '丑' }
    const birthDate = new Date(Date.UTC(1990, 0, 27))
    const gender: Gender = '女'

    const cycles = calculateFateCycles(yearPillar, monthPillar, birthDate, gender)
    // Female + 阴 year -> forward (顺排)
    expect(cycles[0].stem).toBe('戊')
    expect(cycles[0].branch).toBe('寅')
  })

  it('calculates reasonable starting age', () => {
    const yearPillar: Pillar = { stem: '己', branch: '巳' }
    const monthPillar: Pillar = { stem: '丁', branch: '丑' }
    const birthDate = new Date(Date.UTC(1990, 0, 27))
    const gender: Gender = '男'

    const cycles = calculateFateCycles(yearPillar, monthPillar, birthDate, gender)
    expect(cycles[0].startAge).toBeGreaterThanOrEqual(1)
    expect(cycles[0].startAge).toBeLessThanOrEqual(10)
    expect(cycles[1].startAge).toBe(cycles[0].startAge + 10)
  })
})
