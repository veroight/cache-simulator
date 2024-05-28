import type { Operation } from '../Instruction'

class MemoryAccessDTO {
  private operations: [number, Operation][]

  constructor() {
    this.operations = []
  }

  getOperations(): [number, Operation][] {
    return this.operations
  }

  getOperation(address: number): Operation | undefined {
    return this.operations.find((operation) => operation[0] === address)?.[1]
  }

  addOperation(address: number, operation: Operation): void {
    this.operations.push([address, operation])
  }

  clearOperations(): void {
    this.operations = []
  }
}

export { MemoryAccessDTO }
