import type { Operation } from '../Instruction'

type OperationTuple = [number, Operation, number] // [address, operation, byteToWrite]

class MemoryAccessDTO {
  private operations: OperationTuple[]

  constructor() {
    this.operations = []
  }

  getOperations(): OperationTuple[] {
    return this.operations
  }

  getOperation(address: number): Operation | undefined {
    return this.operations.find((operation) => operation[0] === address)?.[1]
  }

  addOperation(address: number, operation: Operation, byteToWrite?: number) {
    this.operations.push([address, operation, byteToWrite ?? 0])
  }

  clearOperations() {
    this.operations = []
  }
}

export { MemoryAccessDTO }
