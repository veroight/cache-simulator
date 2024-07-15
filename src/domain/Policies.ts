import type { Address } from './Address'
import type { CacheL1 } from './Cache'
import type { CacheBlock } from './CacheBlock'
import type { MainMemory } from './MainMemory'

abstract class Policy {}

interface WritePolicy extends Policy {
  type: string
}

interface WriteHitPolicy extends WritePolicy {
  write(block: CacheBlock, address: Address, byte: number, mainMemory: MainMemory): void
}

interface WriteMissPolicy extends WritePolicy {
  write(
    cache: CacheL1,
    address: Address,
    byte: number,
    mainMemory: MainMemory,
    hitPolicy: WriteHitPolicy
  ): void
}

interface SubsPolicy extends Policy {
  getBlockIndex(blocks: CacheBlock[]): number
}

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

class WriteBack implements WriteHitPolicy {
  type: string = 'WriteBack'
  write(block: CacheBlock, address: Address, byte: number, mainMemory: MainMemory) {
    console.log('WriteBack')
    block.setDirty(true)
    block.setDataByte(address.getOffset(), byte)
    block.setLastAccess()
  }
}

class WriteThrough implements WriteHitPolicy {
  type: string = 'WriteThrough'
  write(block: CacheBlock, address: Address, byte: number, mainMemory: MainMemory) {
    console.log('WriteThrough')
    block.setDataByte(address.getOffset(), byte)
    mainMemory.find(block.getAddress() as Address)?.setDataByte(address.getOffset(), byte)
    block.setLastAccess()
  }
}

class WriteAllocate implements WriteMissPolicy {
  type: string = 'WriteAllocate'
  write(
    cache: CacheL1,
    address: Address,
    byte: number,
    mainMemory: MainMemory,
    hitPolicy: WriteHitPolicy
  ) {
    console.log('WriteAllocate')
    //carrega o bloco da memória principal para a cache
    cache.setBlock(address, mainMemory.find(address)?.getData() as number[])

    hitPolicy.write(cache.find(address) as CacheBlock, address, byte, mainMemory)
  }
}

class WriteNoAllocate implements WriteMissPolicy {
  type: string = 'WriteNoAllocate'
  write(
    cache: CacheL1,
    address: Address,
    byte: number,
    mainMemory: MainMemory,
    hitPolicy: WriteHitPolicy
  ) {
    console.log('WriteNoAllocate')
    //escreve diretamente na memória principal
    mainMemory.find(address)?.setDataByte(address.getOffset(), byte)
  }
}

class DMA {
  type: string = 'DMA'

  static write(cache: CacheL1, address: Address, byte: number, mainMemory: MainMemory) {
    console.log('DMA')
    //procura bloco na cache e se estiver dirty e valid, escreve na memória principal(atualiza)
    const block = cache.find(address)
    if (block?.getDirty() && block?.getValid()) {
      const blockClone = block.getData()?.slice()
      mainMemory.find(address)?.setData(blockClone as number[])

      // remove o dirty
      block.setDirty(false)
    }

    //escreve diretamente na memória principal
    mainMemory.find(address)?.setDataByte(address.getOffset(), byte)

    // coloca o bloco na cache invalido
    block?.setValid(false)
  }

  static read(cache: CacheL1, address: Address, mainMemory: MainMemory) {
    // read dma
    // ver se bloco esta na cache e se esta dirty , se estiver
    //   - le o bloco da cache e nao faz mais nada?
    //   - atualiza a memoria(e coloca dirty a 0) e na proxima vez le diretamente da memoria

    console.log('DMA')
    //procura bloco na cache e se estiver dirty e valid, escreve na memória principal(atualiza)
    const block = cache.find(address)
    if (block?.getDirty() && block?.getValid()) {
      const blockClone = block.getData()?.slice()
      mainMemory.find(address)?.setData(blockClone as number[])

      // remove o dirty
      block.setDirty(false)
    }
  }
}

export { WriteBack, WriteThrough, WriteAllocate, WriteNoAllocate, DMA }
export { FIFO, LRU, Random }

export type { WritePolicy, SubsPolicy, WriteHitPolicy, WriteMissPolicy }
