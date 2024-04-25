import { describe, it, expect } from 'vitest'
import { Statistics } from '@/domain/Statistics'

describe('Statistics', () => {
  it('should be able to create a Statistics object', () => {
    const stats = new Statistics()
    expect(stats.getHits()).toBe(0)
    expect(stats.getMisses()).toBe(0)
    expect(stats.getHitRate()).toBe(NaN)
    expect(stats.getMissRate()).toBe(NaN)
  })

  it('should be able to increment hits', () => {
    const stats = new Statistics()
    stats.incrementHits()
    expect(stats.getHits()).toBe(1)
  })

  it('should be able to increment misses', () => {
    const stats = new Statistics()
    stats.incrementMisses()
    expect(stats.getMisses()).toBe(1)
  })

  it('should be able to calculate hit rate', () => {
    const stats = new Statistics()
    stats.incrementHits()
    stats.incrementMisses()
    expect(stats.getHitRate()).toBe(0.5)
  })

  it('should be able to calculate miss rate', () => {
    const stats = new Statistics()
    stats.incrementHits()
    stats.incrementMisses()
    expect(stats.getMissRate()).toBe(0.5)
  })
})
