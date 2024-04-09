import type { WritePolicy } from './Policies'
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

  getTag() {
    return this.tag
  }

  getValid() {
    return this.valid
  }

  getDirty() {
    return this.dirty
  }
}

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
    associativity: Associativity,
    nBlocks: number
  ) {
    this.size = size
    this.writeMissPolicy = writeMissPolicy
    this.writeHitPolicy = writeHitPolicy
    this.associativity = associativity

    const nSets = nBlocks / associativity
    //cria nSets conjuntos
    this.sets = []
    for (let i = 0; i < nSets; i++) {
      const blocks = []
      for (let j = 0; j < associativity; j++) {
        blocks.push(new CacheBlock(null, size, new Address(0, 0)))
      }
      this.sets.push(new CacheSet(blocks, associativity, i))
    }
  }

  getSets() {
    return this.sets
  }

  deleteSet(setIndex: number) {
    this.sets.splice(setIndex, 1)
    console.log('Conjunto', setIndex, 'deletado')
  }

  getAssociativity() {
    return this.associativity
  }

  read(address: Address): Boolean {
    const index = address.getIndex()
    const tag = address.getTag()
    const offset = address.getOffset()

    const set = this.sets[index]
    const blocks = set.getBlocks()

    for (let i = 0; i < blocks.length; i++) {
      if (blocks[i].getTag() === tag && blocks[i].getValid()) {
        console.log('HIT')
        return true
      }
    }

    console.log('MISS')
    return false
  }

  display() {
    console.log('Cache L1')

    for (let i = 0; i < this.sets.length; i++) {
      console.log('Conjunto', i)
      const blocks = this.sets[i].getBlocks()
      for (let j = 0; j < blocks.length; j++) {
        console.log('Bloco', j)
        console.log('Tag:', blocks[j].getTag())
        console.log('Valid:', blocks[j].getValid())
        console.log('Dirty:', blocks[j].getDirty())
        console.log('Data:', blocks[j].getData())
      }
    }
  }
}

export { CacheL1, CacheBlock, CacheSet, Associativity }
