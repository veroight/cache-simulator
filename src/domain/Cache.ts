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
        blocks.push(new CacheBlock([1, 2, 3, 3, 3, 3], size, new Address(0, 0)))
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
