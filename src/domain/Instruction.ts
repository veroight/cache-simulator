import { Address } from './Address'
import { Operation } from './enums/Operation'
import { Result } from './enums/Result'

class Instruction {
  private result: Result | null = null
  private operation: Operation
  private writeByte: number | null = null
  private address: Address

  constructor(operation: Operation, address: Address, writeByte: number | null = null) {
    this.operation = operation
    this.address = address
    this.writeByte = writeByte
  }

  getOperation(): Operation {
    return this.operation
  }

  getAddress(): Address {
    return this.address
  }

  getResult(): Result | null {
    return this.result
  }

  setResult(result: Result) {
    this.result = result
  }

  getWriteByte(): number | null {
    return this.writeByte
  }

  setWriteByte(writeByte: number) {
    this.writeByte = writeByte
  }
}

export { Instruction, Operation, Result }
