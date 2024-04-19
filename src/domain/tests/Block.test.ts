import { describe, it, expect } from 'vitest'
import { Address } from '@/domain/Address'
import { Block } from '@/domain/Block'

const addressWidth = 12
const nBitsOffset = 4
const nBitsIndex = 4

const mockAddress = new Address(0b001011010101, addressWidth, nBitsOffset, nBitsIndex)

describe('Block', () => {
  it('should be able to create a Block', () => {
    const block = new Block(32, [0, 1, 2, 3], mockAddress)
    expect(block.getSize()).toBe(32)
    expect(block.getData()).toEqual([0, 1, 2, 3])
    expect(block.getAddress()).toBe(mockAddress)
  })

  it('should be able to create a Block with null data', () => {
    const block = new Block(32, null, mockAddress)
    expect(block.getSize()).toBe(32)
    expect(block.getData()).toBe(null)
    expect(block.getAddress()).toBe(mockAddress)
  })

  it('should be able to create a Block with string data', () => {
    const block = new Block(32, ['a', 'b'], mockAddress)
    expect(block.getSize()).toBe(32)
    expect(block.getData()).toEqual(['a', 'b'])
    expect(block.getAddress()).toBe(mockAddress)
  })
})
