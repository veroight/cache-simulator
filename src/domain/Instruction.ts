import { Address } from './Block'

enum Operation {
  READ = 'READ',
  WRITE = 'WRITE',
  DMA = 'DMA'
}

enum Result {
  HIT = 'HIT',
  MISS = 'MISS',
  SUCCESS = 'SUCCESS',
  FAIL = 'FAIL'
}

class Instruction {
  private result: Result | null = null
  private operation: string
  private address: Address

  constructor(operation: string, address: Address) {
    this.operation = operation
    this.address = address
  }
}

export { Instruction, Operation, Result }
