import { describe, it, expect } from 'vitest'
import { Address } from '@/domain/Address'

const addressWidth = 12
const nBitsOffset = 4
const nBitsIndex = 4

const binaryAddress = 0b001011010111

describe('Address', () => {
  it('should be able to create an Address object', () => {
    const address = new Address(binaryAddress, addressWidth, nBitsOffset, nBitsIndex)
    expect(address.getAddress()).toBe(binaryAddress)
    expect(address.getNBitsOffset()).toBe(4)
    expect(address.getNBitsIndex()).toBe(4)
    expect(address.getNBitsTag()).toBe(4) // addressWidth - nBitsOffset - nBitsIndex
  })

  it('should be able to get the tag', () => {
    const address = new Address(binaryAddress, addressWidth, nBitsOffset, nBitsIndex)
    expect(address.getTag()).toBe(0b0010)
  })

  it('should be able to get the block address', () => {
    const address = new Address(binaryAddress, addressWidth, nBitsOffset, nBitsIndex)
    expect(address.getBlockAddress()).toBe(0b00101101)
  })

  it('should be able to get the index', () => {
    const address = new Address(binaryAddress, addressWidth, nBitsOffset, nBitsIndex)
    expect(address.getIndex()).toBe(0b1101)
  })

  it('should be able to get the offset', () => {
    const address = new Address(binaryAddress, addressWidth, nBitsOffset, nBitsIndex)
    expect(address.getOffset()).toBe(0b0111)
  })

  it('should be able to get the width', () => {
    const address = new Address(binaryAddress, addressWidth, nBitsOffset, nBitsIndex)
    expect(address.getWidth()).toBe(addressWidth)
  })
})
