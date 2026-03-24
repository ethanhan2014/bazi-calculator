import { describe, it, expect } from 'vitest'
import { getSolarTermDate, getSolarTermsForYear, findMonthBranchIndex } from '../../src/engine/solar-terms'

describe('solar terms', () => {
  it('calculates Lichun 2024 correctly (Feb 4)', () => {
    const lichun = getSolarTermDate(2024, 0)
    expect(lichun.getUTCFullYear()).toBe(2024)
    expect(lichun.getUTCMonth()).toBe(1) // February
    expect(lichun.getUTCDate()).toBe(4)
  })

  it('calculates Jingzhe 2024 correctly (Mar 5)', () => {
    const jingzhe = getSolarTermDate(2024, 2)
    expect(jingzhe.getUTCFullYear()).toBe(2024)
    expect(jingzhe.getUTCMonth()).toBe(2) // March
    expect(jingzhe.getUTCDate()).toBe(5)
  })

  it('calculates Xiazhi 2024 correctly (Jun 21)', () => {
    const xiazhi = getSolarTermDate(2024, 9)
    expect(xiazhi.getUTCFullYear()).toBe(2024)
    expect(xiazhi.getUTCMonth()).toBe(5) // June
    expect(xiazhi.getUTCDate()).toBe(21)
  })

  it('calculates Lichun 2000 correctly (Feb 4)', () => {
    const lichun = getSolarTermDate(2000, 0)
    expect(lichun.getUTCMonth()).toBe(1)
    expect(lichun.getUTCDate()).toBe(4)
  })

  it('calculates Dongzhi 2024 correctly (Dec 21)', () => {
    const dongzhi = getSolarTermDate(2024, 21)
    expect(dongzhi.getUTCMonth()).toBe(11)
    expect(dongzhi.getUTCDate()).toBe(21)
  })

  it('returns all 24 solar terms for a year', () => {
    const terms = getSolarTermsForYear(2024)
    expect(terms).toHaveLength(24)
    expect(terms[0].getUTCMonth()).toBe(1) // Feb (Lichun)
  })

  it('determines month branch index from date', () => {
    // Feb 5 2024 is after Lichun -> month branch = 寅 (index 2)
    expect(findMonthBranchIndex(new Date(Date.UTC(2024, 1, 5)))).toBe(2)
    // Jan 15 2024 is before Lichun -> still 丑 month (index 1)
    expect(findMonthBranchIndex(new Date(Date.UTC(2024, 0, 15)))).toBe(1)
  })
})
