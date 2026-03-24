import { describe, it, expect } from 'vitest'
import { countElements, calculateDayMasterStrength, determineFavorableElements } from '../../src/engine/five-elements'
import type { BaziChart } from '../../src/engine/types'

describe('five elements', () => {
  // Test chart: 己巳 丁丑 庚子 戊寅
  const chart: BaziChart = {
    year: { stem: '己', branch: '巳' },
    month: { stem: '丁', branch: '丑' },
    day: { stem: '庚', branch: '子' },
    hour: { stem: '戊', branch: '寅' },
  }

  describe('countElements', () => {
    it('counts weighted elements across all pillars', () => {
      const counts = countElements(chart)
      expect(counts['金']).toBeGreaterThan(1)
      expect(counts['土']).toBeGreaterThan(2)
      // Check all elements are non-negative
      for (const val of Object.values(counts)) {
        expect(val).toBeGreaterThanOrEqual(0)
      }
    })
  })

  describe('dayMasterStrength', () => {
    it('determines strength for 庚金 day master in 丑 month', () => {
      const strength = calculateDayMasterStrength(chart)
      expect(['旺', '弱']).toContain(strength)
    })
  })

  describe('favorableElements', () => {
    it('returns favorable elements for weak day master', () => {
      const favorites = determineFavorableElements('金', '弱')
      expect(favorites).toContain('土') // 土 generates 金
      expect(favorites).toContain('金') // same element
    })

    it('returns favorable elements for strong day master', () => {
      const favorites = determineFavorableElements('木', '旺')
      expect(favorites).toHaveLength(2)
      expect(favorites).toContain('火') // 木 generates 火 (食伤)
      expect(favorites).toContain('金') // 金 controls 木 (官杀)
    })
  })
})
