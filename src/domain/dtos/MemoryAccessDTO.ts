import type { Operation } from '../Instruction'

// type OperationTuple = [number, Operation, number] // [address, operation, byteToWrite]

type Access = {
  address: number
  operation: Operation
  isDma: boolean
  byteToWrite?: number
}
class MemoryAccessDTO {
  private operations: Access[]

  constructor() {
    this.operations = []
  }

  getOperations(): Access[] {
    return this.operations
  }

  getOperation(address: number): Operation | undefined {
    return this.operations.find((operation) => operation.address === address)?.operation
  }

  addOperation(address: number, operation: Operation, isDma: boolean, byteToWrite: number = 0) {
    this.operations.push({ address, operation, isDma, byteToWrite })
  }

  clearOperations() {
    this.operations = []
  }
}

export type { Access }
export { MemoryAccessDTO }
