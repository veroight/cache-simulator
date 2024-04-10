import { Block, Address } from './Block'

class MemoryBlock extends Block {
  constructor(data: number[], size: number, address: Address) {
    super(size, data, address)
  }
}

class MainMemory {
  private size: number
  private blocks: MemoryBlock[]
  private blockSize: number
  private addressWidth: number

  constructor(size: number, nBlocks: number, blockSize: number, addressWidth: number) {
    this.size = size
    this.blockSize = blockSize
    this.addressWidth = addressWidth

    // Create blocks
    this.blocks = []
    for (let i = 0; i < nBlocks; i++) {
      const nBitsOffset = Math.log2(blockSize)
      const address = new Address(i << nBitsOffset, addressWidth, nBitsOffset, 0) //todo
      const data = new Array(blockSize).fill(0)
      this.blocks.push(new MemoryBlock(data, blockSize, address))
    }
  }

  getBlocks(): MemoryBlock[] {
    return this.blocks
  }

  find(address: Address): MemoryBlock | null {
    return (
      this.blocks.find(
        (block) => block.getAddress()?.getBlockAddress() === address.getBlockAddress()
      ) || null
    )
  }
}

export { MainMemory, MemoryBlock }
