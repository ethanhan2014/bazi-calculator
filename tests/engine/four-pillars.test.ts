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
    it('calculates for Jan 27, 1990 = 壬辰 (verified via 万年历)', () => {
      const pillar = calculateDayPillar(new Date(Date.UTC(1990, 0, 27)))
      expect(pillar.stem).toBe('壬')
      expect(pillar.branch).toBe('辰')
    })

    it('calculates for May 18, 1984 = 壬子 (verified via 万年历)', () => {
      const pillar = calculateDayPillar(new Date(Date.UTC(1984, 4, 18)))
      expect(pillar.stem).toBe('壬')
      expect(pillar.branch).toBe('子')
    })

    it('calculates for Jan 1, 2024 = 甲子 (verified via 万年历)', () => {
      const pillar = calculateDayPillar(new Date(Date.UTC(2024, 0, 1)))
      expect(pillar.stem).toBe('甲')
      expect(pillar.branch).toBe('子')
    })
  })

  describe('hour pillar', () => {
    it('壬辰日 寅时 -> 壬寅', () => {
      // 壬 day stem index = 8, FIVE_RATS_HOUR[8] = 8 (壬)
      // hour stem = (8 + 2) % 10 = 0 -> 甲? No wait...
      // FIVE_RATS_HOUR = [0, 2, 4, 6, 8, 0, 2, 4, 6, 8]
      // 壬 index = 8, FIVE_RATS_HOUR[8] = 8 (壬)
      // 寅 = branch index 2
      // hour stem = (8 + 2) % 10 = 0 -> 甲? That doesn't seem right.
      // Actually: 壬日 子时 = 壬子, 丑时 = 癸丑, 寅时 = 甲寅? No...
      // 壬/癸日 -> 子时天干为壬 (index 8)
      // So: 子=壬, 丑=癸, 寅=甲 -> yes hour stem for 寅 = (8+2)%10 = 0 = 甲
      // But wait, the Five Rats rule: 壬日 子时 starts at 庚
      // Actually FIVE_RATS_HOUR[8] = 8, which means 壬 for 子时... hmm
      // Let me just check: 庚日 寅时 -> FIVE_RATS_HOUR[6] = 6 -> (6+2)%10 = 8 = 壬 -> 壬寅?
      // No, 庚日 should be: 子时=丙, so FIVE_RATS_HOUR[6] should be 2 (丙)
      // FIVE_RATS_HOUR = [0, 2, 4, 6, 8, 0, 2, 4, 6, 8]
      // Index 6 (庚) = 8? That gives 子时=壬, which is wrong.
      // Actually the standard rule: 甲己->甲子, 乙庚->丙子, 丙辛->戊子, 丁壬->庚子, 戊癸->壬子
      // So: 庚 index 6 -> should map to 丙 (index 2) for 子时
      // But FIVE_RATS_HOUR[6] = 8, not 2! The array is WRONG for indices 5-9.
      // Wait, let me re-read: [0, 2, 4, 6, 8, 0, 2, 4, 6, 8]
      // Index 0 (甲) = 0 (甲) ✓
      // Index 1 (乙) = 2 (丙)? No! 乙庚->丙子, so 乙 should also be 丙=2? No!
      // The rule is: 甲己->甲(0), 乙庚->丙(2), 丙辛->戊(4), 丁壬->庚(6), 戊癸->壬(8)
      // So: 甲=0, 己=0, 乙=2, 庚=2, 丙=4, 辛=4, 丁=6, 壬=6, 戊=8, 癸=8
      // As array indexed 0-9: [0, 2, 4, 6, 8, 0, 2, 4, 6, 8]
      // Index 1 (乙) = 2 ✓ (丙), Index 6 (庚) = 2? No, array[6] = 4!
      // Wait: [0, 2, 4, 6, 8, 0, 2, 4, 6, 8]
      //        甲 乙 丙 丁 戊 己 庚 辛 壬 癸
      // 庚 = index 6 = 2? No the array value at index 6 is 2.
      // But 庚 should map to 丙(2) per 乙庚->丙子. Yes! array[6] = 2 = 丙. ✓
      // 壬 = index 8 = 8? But 壬 should map to 庚(6) per 丁壬->庚子. array[8] = 8 ≠ 6. ✗!
      // The array is: [0, 2, 4, 6, 8, 0, 2, 4, 6, 8]
      // This maps: 甲=0✓ 乙=2✓ 丙=4✓ 丁=6✓ 戊=8✓ 己=0✓ 庚=2✓ 辛=4✓ 壬=6✓ 癸=8✓
      // Wait that's right! 壬 at index 8 gets value 6 (庚)!
      // Let me recount: index 0=0, 1=2, 2=4, 3=6, 4=8, 5=0, 6=2, 7=4, 8=6, 9=8
      // 壬(8) = 6 = 庚 ✓ per 丁壬->庚子
      // OK so the array is actually correct! I was miscounting.
      // So for 壬日(8), FIVE_RATS_HOUR[8] = 6 (庚)
      // 寅时(branch 2): hour stem = (6 + 2) % 10 = 8 = 壬 -> 壬寅
      const pillar = calculateHourPillar(2, '壬')
      expect(pillar.stem).toBe('壬')
      expect(pillar.branch).toBe('寅')
    })
  })

  describe('split zi hour', () => {
    it('early zi uses entered date day pillar', () => {
      const chart = calculateFourPillars(1990, 1, 27, 0, true)
      expect(chart.day.stem).toBe('壬')
      expect(chart.day.branch).toBe('辰')
    })

    it('late zi uses entered date day pillar', () => {
      const chart = calculateFourPillars(1990, 1, 27, 0, false)
      expect(chart.day.stem).toBe('壬')
      expect(chart.day.branch).toBe('辰')
    })

    it('consecutive days have different day pillars', () => {
      const chart27 = calculateFourPillars(1990, 1, 27, 0, true)
      const chart28 = calculateFourPillars(1990, 1, 28, 0, false)
      expect(chart27.day).not.toEqual(chart28.day)
    })
  })

  describe('integration', () => {
    it('1984-05-18 寅时 = 甲子 己巳 壬子 壬寅', () => {
      const chart = calculateFourPillars(1984, 5, 18, 2)
      expect(chart.year).toEqual({ stem: '甲', branch: '子' })
      expect(chart.month).toEqual({ stem: '己', branch: '巳' })
      expect(chart.day).toEqual({ stem: '壬', branch: '子' })
      expect(chart.hour).toEqual({ stem: '壬', branch: '寅' })
    })

    it('2000-01-01 子时 year is 己卯 (before Lichun)', () => {
      const chart = calculateFourPillars(2000, 1, 1, 0)
      expect(chart.year.stem).toBe('己')
      expect(chart.year.branch).toBe('卯')
    })
  })
})
