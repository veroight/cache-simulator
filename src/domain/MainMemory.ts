import { Block } from './Block'
import { Address } from './Address'

class MemoryBlock extends Block {
  constructor(data: number[] | [string, string], size: number, address: Address) {
    super(size, data, address)
  }
}

class MainMemory {
  private blocks: MemoryBlock[]
  private blockSize: number
  private addressWidth: number

  constructor(nBlocks: number, blockSize: number, addressWidth: number) {
    this.blockSize = blockSize
    this.addressWidth = addressWidth

    // Create blocks
    this.blocks = []
    for (let i = 0; i < nBlocks; i++) {
      const nBitsOffset = Math.log2(blockSize)
      const address = new Address(i << nBitsOffset, addressWidth, nBitsOffset, 0) //todo

      //fill random data
      // const data = new Array(blockSize).fill(0).map(() => Math.floor(Math.random() * 256))

      //generate [letter, hexadecimalcolor]
      // const data: [string, string] = [
      //   String.fromCharCode(65 + Math.floor(Math.random() * 26)),
      //   Math.floor(Math.random() * 16777215).toString(16)
      // ]

      //generate random data
      const data = new Array(blockSize).fill(0).map(() => Math.floor(Math.random() * 256))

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
