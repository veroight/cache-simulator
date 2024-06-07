import { Address } from './Address'
import { Operation } from './enums/Operation'
import { Result } from './enums/Result'

class Instruction {
  private result: Result | null = null
  private operation: Operation
  private isDma: boolean = false
  private writeByte: number | null = null
  private address: Address

  constructor(
    operation: Operation,
    address: Address,
    isDma: boolean,
    writeByte: number | null = null
  ) {
    this.operation = operation
    this.address = address
    this.writeByte = writeByte
    this.isDma = isDma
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

  getIsDma(): boolean {
    return this.isDma
  }

  setIsDma(isDma: boolean) {
    this.isDma = isDma
  }
}

export { Instruction, Operation, Result }
