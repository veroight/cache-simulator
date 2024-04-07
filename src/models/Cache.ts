import { WritePolicy } from './Policies'
import { Block, Address } from './Block'

enum Associativity {
  DIRECT = 1,
  TWO_WAY = 2,
  FOUR_WAY = 4,
  EIGHT_WAY = 8
}

class CacheBlock extends Block {
  private tag: number | null = null
  private valid: boolean = false
  private dirty: boolean = false

  constructor(data: number[], size: number, address: Address) {
    super(size, data, address)
  }
}

class CacheSet {
  private blocks: CacheBlock[]

  constructor(blocks: CacheBlock[]) {
    this.blocks = blocks
  }
}

class CacheL1 {
  private size: number
  private writeMissPolicy: WritePolicy
  private writeHitPolicy: WritePolicy
  private associativity: Associativity
  private sets: CacheSet[]

  constructor(
    size: number,
    writeMissPolicy: WritePolicy,
    writeHitPolicy: WritePolicy,
    associativity: Associativity
  ) {
    this.size = size
    this.writeMissPolicy = writeMissPolicy
    this.writeHitPolicy = writeHitPolicy
    this.associativity = associativity
    this.sets = []
  }
}

export { CacheL1, CacheBlock, CacheSet, Associativity }
