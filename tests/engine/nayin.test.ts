import { describe, it, expect } from 'vitest'
import { getNayin } from '../../src/engine/nayin'

describe('nayin', () => {
  it('returns nayin for 甲子', () => {
    expect(getNayin('甲', '子')).toBe('海中金')
  })

  it('returns nayin for 壬戌', () => {
    expect(getNayin('壬', '戌')).toBe('大海水')
  })

  it('returns nayin for 丙午', () => {
    expect(getNayin('丙', '午')).toBe('天河水')
  })
})
