import { describe, test, expect } from 'vitest'
import { FIFO, LRU, Random } from '../Policies'
import { CacheBlock } from '../CacheBlock'

describe('Policies', () => {
  test('replacement policy FIFO', () => {
    const replacementPolicy = new FIFO()
    expect(replacementPolicy.getBlockIndex).toBeDefined()

    const cacheBlocks = [new CacheBlock([1], 32, null), new CacheBlock([2], 32, null)]
    const index = replacementPolicy.getBlockIndex(cacheBlocks)
    expect(index).toBe(0)
  })

  test('replacement policy LRU', () => {
    const replacementPolicy = new LRU()
    expect(replacementPolicy.getBlockIndex).toBeDefined()

    const cacheBlocks = [new CacheBlock([1], 32, null), new CacheBlock([2], 32, null)]
    let index = replacementPolicy.getBlockIndex(cacheBlocks)
    expect(index).toBe(0)

    cacheBlocks[1].setLastAccess()

    index = replacementPolicy.getBlockIndex(cacheBlocks)
    expect(index).toBe(0)
  })

  test('replacement policy Random', () => {
    const random = [0.9, 0.1]

    const replacementPolicy = new Random(random)
    expect(replacementPolicy.getBlockIndex).toBeDefined()

    const cacheBlocks = [new CacheBlock([1], 32, null), new CacheBlock([2], 32, null)]
    let index = replacementPolicy.getBlockIndex(cacheBlocks)
    expect(index).toBe(1)

    index = replacementPolicy.getBlockIndex(cacheBlocks)
    expect(index).toBe(0)
  })
})
