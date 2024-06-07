import { describe, it, expect } from 'vitest'
import { Instruction, Operation, Result } from '@/domain/Instruction'
import { Address } from '@/domain/Address'

const addressWidth = 12
const nBitsOffset = 4
const nBitsIndex = 4

const mockAddress = new Address(0b001011, addressWidth, nBitsOffset, nBitsIndex)

describe('Instruction', () => {
  it('should be able to create an Instruction', () => {
    const instruction = new Instruction(Operation.READ, mockAddress, false)
    expect(instruction.getOperation()).toBe(Operation.READ)
    expect(instruction.getAddress()).toBe(mockAddress)
    expect(instruction.getResult()).toBe(null)
  })

  it('should be able to set and get a result', () => {
    const instruction = new Instruction(Operation.READ, mockAddress, false)
    instruction.setResult(Result.HIT)
    expect(instruction.getResult()).toBe(Result.HIT)
  })
})
