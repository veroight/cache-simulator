import { Block, Address } from './Block'

class MemoryBlock extends Block {
  constructor(data: number[], size: number, address: Address) {
    super(size, data, address)
  }
}

class MainMemory {
  private size: number
  private blocks: MemoryBlock[]

  constructor(size: number, nBlocks: number) {
    this.size = size

    // Create blocks
    this.blocks = []
    for (let i = 0; i < nBlocks; i++) {
      const block = new MemoryBlock([1, 2, 3, 4], size, new Address(1, 1))
      this.blocks.push(block)
    }
  }

  getBlocks(): MemoryBlock[] {
    return this.blocks
  }
}

export { MainMemory, MemoryBlock }
