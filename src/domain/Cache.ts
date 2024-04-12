import type { WritePolicy } from './Policies'
import { Address } from './Address'
import { Block } from './Block'
import { CacheBlock } from './CacheBlock'
import { CacheSet } from './CacheSet'
import { Associativity } from './enums/Associativity'

class CacheL1 {
  private size: number
  private writeMissPolicy: WritePolicy
  private writeHitPolicy: WritePolicy
  private associativity: Associativity
  private sets: CacheSet[]
  private blockSize: number
  private addressWidth: number

  constructor(
    size: number,
    writeMissPolicy: WritePolicy,
    writeHitPolicy: WritePolicy,
    associativity: Associativity,
    nBlocks: number,
    blockSize: number,
    addressWidth: number
  ) {
    this.size = size
    this.writeMissPolicy = writeMissPolicy
    this.writeHitPolicy = writeHitPolicy
    this.associativity = associativity
    this.blockSize = blockSize
    this.addressWidth = addressWidth

    const nSets = nBlocks / associativity
    //cria nSets conjuntos
    this.sets = []
    for (let i = 0; i < nSets; i++) {
      const blocks = []
      for (let j = 0; j < associativity; j++) {
        blocks.push(new CacheBlock(null, blockSize, null))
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
    //todo, criar interface, cache e ram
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

  find(address: Address): CacheBlock | null {
    const index = address.getIndex()
    const tag = address.getTag()
    const offset = address.getOffset()

    const set = this.sets[index]
    const blocks = set.getBlocks()

    for (let i = 0; i < blocks.length; i++) {
      if (blocks[i].getTag() === tag && blocks[i].getValid()) {
        return blocks[i]
      }
    }

    return null
  }

  setBlock(address: Address, data: number[] | [string, string]): Boolean {
    const index = address.getIndex()
    const tag = address.getTag()
    const offset = address.getOffset()

    const set = this.sets[index]
    const blocks = set.getBlocks()

    //todo verificar politica de substituição
    for (let i = 0; i < blocks.length; i++) {
      if (!blocks[i].getValid()) {
        blocks[i] = new CacheBlock(data, this.blockSize, address)
        blocks[i].setValid(true)
        return true
      }
    }

    return false
  }
}

export { CacheL1, CacheBlock, CacheSet, Associativity }
