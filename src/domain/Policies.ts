import type { CacheBlock } from './CacheBlock'

abstract class Policy {
  abstract getBlockIndex(blocks: CacheBlock[]): number
}

interface WritePolicy extends Policy {}

interface SubsPolicy extends Policy {}

// •	Least Recently Used (LRU): Substitui o bloco que não foi utilizado há mais tempo.
class LRU implements SubsPolicy {
  getBlockIndex(block: CacheBlock[]): number {
    let min = block[0].getLastAccessTime()
    let index = 0
    for (let i = 1; i < block.length; i++) {
      if (block[i].getLastAccessTime() < min) {
        min = block[i].getLastAccessTime()
        index = i
      }
    }
    return index
  }
}

// •	First-In, First-Out (FIFO): Substitui o bloco que está na cache há mais tempo, independentemente do uso.
class FIFO implements SubsPolicy {
  getBlockIndex(block: CacheBlock[]): number {
    let min = block[0].getCreationTime()
    let index = 0
    for (let i = 1; i < block.length; i++) {
      if (block[i].getCreationTime() < min) {
        min = block[i].getCreationTime()
        index = i
      }
    }
    return index
  }
}

class Random implements SubsPolicy {
  private index = 0
  private randomValues: number[] | null = []

  constructor(aleatorios: number[] | null = null) {
    this.randomValues = aleatorios
  }

  getBlockIndex(block: CacheBlock[]): number {
    if (this.randomValues !== null) {
      if (this.index >= this.randomValues.length) {
        this.index = 0
      }
      return Math.floor(this.randomValues[this.index++] * block.length)
    }
    return Math.floor(Math.random() * block.length)
  }
}

class WriteBack implements WritePolicy {
  getBlockIndex(): number {
    throw new Error('Method not implemented.')
  }
}

class WriteThrough implements WritePolicy {
  getBlockIndex(): number {
    throw new Error('Method not implemented.')
  }
}

class WriteAllocate implements WritePolicy {
  getBlockIndex(): number {
    throw new Error('Method not implemented.')
  }
}

class WriteNoAllocate implements WritePolicy {
  getBlockIndex(): number {
    throw new Error('Method not implemented.')
  }
}

export { WriteBack, WriteThrough, WriteAllocate, WriteNoAllocate }
export { FIFO, LRU, Random }

export type { WritePolicy, SubsPolicy }
