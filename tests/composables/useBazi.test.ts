import { describe, it, expect } from 'vitest'
import { useBazi } from '../../src/composables/useBazi'

describe('useBazi composable', () => {
  it('starts with null result', () => {
    const { result } = useBazi()
    expect(result.value).toBeNull()
  })

  it('calculates full chart for known date', () => {
    const { year, month, day, hourBranchIndex, gender, calculate, result } = useBazi()
    year.value = 1990
    month.value = 1
    day.value = 27
    hourBranchIndex.value = 2
    gender.value = '男'
    calculate()

    expect(result.value).not.toBeNull()
    const r = result.value!

    expect(r.chart.year).toEqual({ stem: '己', branch: '巳' })
    expect(r.chart.month).toEqual({ stem: '丁', branch: '丑' })
    expect(r.chart.day).toEqual({ stem: '壬', branch: '辰' })
    expect(r.chart.hour).toEqual({ stem: '壬', branch: '寅' })

    expect(r.fiveElements.dayMasterElement).toBe('水')
    expect(['旺', '弱']).toContain(r.fiveElements.dayMasterStrength)
    expect(r.fiveElements.favorableElements).toHaveLength(2)

    expect(r.tenGods).toBeDefined()
    expect(r.fateCycles).toHaveLength(8)

    expect(r.nayin.year).toBeTruthy()
    expect(r.nayin.month).toBeTruthy()
    expect(r.nayin.day).toBeTruthy()
    expect(r.nayin.hour).toBeTruthy()

    // Current transits (流年/流月/流日)
    expect(r.transits).not.toBeNull()
    expect(r.transits!.year.pillar.stem).toBeTruthy()
    expect(r.transits!.month.pillar.stem).toBeTruthy()
    expect(r.transits!.day.pillar.stem).toBeTruthy()
    expect(r.transits!.date).toContain('年')
  })
})
