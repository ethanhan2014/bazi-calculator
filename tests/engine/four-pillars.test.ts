import { describe, it, expect } from 'vitest'
import { calculateYearPillar, calculateMonthPillar, calculateDayPillar, calculateHourPillar, calculateFourPillars } from '../../src/engine/four-pillars'

describe('four pillars', () => {
  describe('year pillar', () => {
    it('uses Lichun boundary - before Lichun uses previous year', () => {
      // Jan 27 1990 before Lichun -> 己巳 year (1989)
      const pillar = calculateYearPillar(new Date(Date.UTC(1990, 0, 27)))
      expect(pillar.stem).toBe('己')
      expect(pillar.branch).toBe('巳')
    })

    it('after Lichun uses current year', () => {
      // Feb 10 1990 after Lichun -> 庚午 year
      const pillar = calculateYearPillar(new Date(Date.UTC(1990, 1, 10)))
      expect(pillar.stem).toBe('庚')
      expect(pillar.branch).toBe('午')
    })
  })

  describe('month pillar', () => {
    it('derives month stem from year stem', () => {
      // 己巳年 丑月 -> 丁丑
      const pillar = calculateMonthPillar(new Date(Date.UTC(1990, 0, 27)))
      expect(pillar.stem).toBe('丁')
      expect(pillar.branch).toBe('丑')
    })
  })

  describe('day pillar', () => {
    it('calculates for Jan 27, 1990 = 庚子', () => {
      const pillar = calculateDayPillar(new Date(Date.UTC(1990, 0, 27)))
      expect(pillar.stem).toBe('庚')
      expect(pillar.branch).toBe('子')
    })
  })

  describe('hour pillar', () => {
    it('庚子日 寅时 -> 戊寅', () => {
      const pillar = calculateHourPillar(2, '庚')
      expect(pillar.stem).toBe('戊')
      expect(pillar.branch).toBe('寅')
    })
  })

  describe('split zi hour', () => {
    it('early zi uses entered date day pillar', () => {
      const chart = calculateFourPillars(1990, 1, 27, 0, true)
      expect(chart.day.stem).toBe('庚')
      expect(chart.day.branch).toBe('子')
    })

    it('late zi uses entered date day pillar', () => {
      const chart = calculateFourPillars(1990, 1, 27, 0, false)
      expect(chart.day.stem).toBe('庚')
      expect(chart.day.branch).toBe('子')
    })

    it('consecutive days have different day pillars', () => {
      const chart27 = calculateFourPillars(1990, 1, 27, 0, true)
      const chart28 = calculateFourPillars(1990, 1, 28, 0, false)
      expect(chart27.day).not.toEqual(chart28.day)
    })
  })

  describe('integration', () => {
    it('1990-01-27 寅时 = 己巳 丁丑 庚子 戊寅', () => {
      const chart = calculateFourPillars(1990, 1, 27, 2)
      expect(chart.year).toEqual({ stem: '己', branch: '巳' })
      expect(chart.month).toEqual({ stem: '丁', branch: '丑' })
      expect(chart.day).toEqual({ stem: '庚', branch: '子' })
      expect(chart.hour).toEqual({ stem: '戊', branch: '寅' })
    })

    it('2000-01-01 子时 year is 己卯 (before Lichun)', () => {
      const chart = calculateFourPillars(2000, 1, 1, 0)
      expect(chart.year.stem).toBe('己')
      expect(chart.year.branch).toBe('卯')
    })
  })
})
