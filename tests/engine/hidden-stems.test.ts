import { describe, it, expect } from 'vitest'
import { getHiddenStems } from '../../src/engine/hidden-stems'

describe('hidden stems', () => {
  it('returns single stem for 子', () => {
    const result = getHiddenStems('子')
    expect(result).toEqual([{ stem: '癸', weight: 0.7 }])
  })

  it('returns three stems for 丑 with correct weights', () => {
    const result = getHiddenStems('丑')
    expect(result).toEqual([
      { stem: '己', weight: 0.7 },
      { stem: '癸', weight: 0.3 },
      { stem: '辛', weight: 0.1 },
    ])
  })

  it('returns two stems for 午', () => {
    const result = getHiddenStems('午')
    expect(result).toEqual([
      { stem: '丁', weight: 0.7 },
      { stem: '己', weight: 0.3 },
    ])
  })
})
