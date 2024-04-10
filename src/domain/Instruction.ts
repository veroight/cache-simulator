import { Address } from './Address'
import { Operation } from './enums/Operation'
import { Result } from './enums/Result'

class Instruction {
  private result: Result | null = null
  private operation: Operation
  private address: Address

  constructor(operation: Operation, address: Address) {
    this.operation = operation
    this.address = address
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
}

export { Instruction, Operation, Result }
