import { Block, Address } from './Block'

class MemoryBlock extends Block {
  constructor(data: number[], size: number, address: Address) {
    super(size, data, address)
  }
}

class MainMemory {
  private size: number
  private blocks: MemoryBlock[]

  constructor(size: number) {
    this.size = size
    this.blocks = []
  }
}

export { MainMemory, MemoryBlock }
