import { describe, it, expect } from 'vitest'
import { Address } from '@/domain/Address'

const addressWidth = 12
const nBitsOffset = 4
const nBitsIndex = 4

describe('Address', () => {
  it('should be able to create an Address object', () => {
    const address = new Address(0b001011010111, addressWidth, nBitsOffset, nBitsIndex)
    expect(address.getAddress()).toBe(0b001011010111)
    expect(address.getNBitsOffset()).toBe(4)
    expect(address.getNBitsIndex()).toBe(4)
    expect(address.getNBitsTag()).toBe(4)
  })

  it('should be able to get the tag', () => {
    const address = new Address(0b001011010111, addressWidth, nBitsOffset, nBitsIndex)
    expect(address.getTag()).toBe(0b0010)
  })
})
