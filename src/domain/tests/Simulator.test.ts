import { describe, test, expect, expectTypeOf } from 'vitest'
import { Simulator } from '@/domain/Simulator'
import { Address } from '@/domain/Address'
import { Instruction, Operation, Result } from '@/domain/Instruction'
import { PropertiesDTO } from '../dtos/PropertiesDTO'

const properties = new PropertiesDTO(8, 8, 8, 0, 2, 'LRU', 'WriteAllocate', 'WriteAllocate')

describe('Simulator', () => {
  // TODO: meti estes testes aqui mas criar um test file para as properties
  test('calculate offset bits', () => {
    expect(properties.getBlockSize()).toBe(8)
    expect(properties.getOffsetBits()).toBe(3)
  })

  test('calculate number of sets', () => {
    expect(properties.getNumSets()).toBe(4)
  })

  test('calculate index bits', () => {
    expect(properties.getBlockNumber()).toBe(8)
    expect(properties.getAssociativity()).toBe(2)
    expect(properties.getNumSets()).toBe(4)
    expect(properties.getIndexBits()).toBe(2)
  })

  test('calculate address bits', () => {
    expect(properties.getAddressSize()).toBe(8)
    expect(properties.getAddressBits()).toBe(5)
  })

  test('calculate tag bits', () => {
    expect(properties.getAddressSize()).toBe(8)
    expect(properties.getOffsetBits()).toBe(3)
    expect(properties.getIndexBits()).toBe(2)
    expect(properties.getTagBits()).toBe(3)
  })

  test('create a simulator', () => {
    const simulator = new Simulator([], properties)
    expect(simulator).toBeInstanceOf(Simulator)
    expect(simulator.getCache()).toBeDefined()
    expect(simulator.getMainMemory()).toBeDefined()
    expect(simulator.getStatistics()).toBeDefined()
  })

  test('run a hit and miss simulation', () => {
    const instructions = [
      new Instruction(
        Operation.READ,
        new Address(
          0b001011,
          properties.getAddressSize(),
          properties.getOffsetBits(),
          properties.getIndexBits()
        )
      ),
      new Instruction(
        Operation.READ,
        new Address(
          0b001011,
          properties.getAddressSize(),
          properties.getOffsetBits(),
          properties.getIndexBits()
        )
      )
    ]

    // instanciar um simulador com 2 intruções de leitura ao mesmo endereço
    const simulator = new Simulator(instructions, properties)

    // correr a 1ª instrução e garantir que o resultado é um miss de 1ª referência
    simulator.runCurrentInstruction()
    expect(simulator.getCurrentInstructionIndex()).toBe(0)
    expect(simulator.getInstructions()[0].getResult()).toBe(Result.MISS)

    // correr a 2ª instrução e garantir que o resultado é um hit
    simulator.nextInstruction()
    expect(simulator.getCurrentInstructionIndex()).toBe(1)
    simulator.runCurrentInstruction()
    expect(simulator.getInstructions()[1].getResult()).toBe(Result.HIT)
  })
})
