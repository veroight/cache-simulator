import { CacheBlock } from './CacheBlock'
import { Associativity } from './enums/Associativity'

class CacheSet {
  private index: number
  private blocks: CacheBlock[]
  private associativity: Associativity

  constructor(blocks: CacheBlock[], associativity: Associativity, index: number) {
    this.blocks = blocks
    this.associativity = associativity
    this.index = index
  }

  getBlocks() {
    return this.blocks
  }

  getIndex() {
    return this.index
  }
}

export { CacheSet }
