import { type WriteMissPolicy, type WriteHitPolicy, type SubsPolicy, Random } from './Policies'
import { Address } from './Address'
import { Block } from './Block'
import { CacheBlock } from './CacheBlock'
import { CacheSet } from './CacheSet'
import { Associativity } from './enums/Associativity'
import type { MainMemory } from './MainMemory'

class CacheL1 {
  private size: number
  private writeMissPolicy: WriteMissPolicy
  private writeHitPolicy: WriteHitPolicy
  private replacementPolicy: SubsPolicy
  private associativity: Associativity
  private sets: CacheSet[]
  private blockSize: number
  private addressWidth: number
  private mainMemory: MainMemory

  constructor(
    size: number,
    writeMissPolicy: WriteMissPolicy,
    writeHitPolicy: WriteHitPolicy,
    replacementPolicy: SubsPolicy,
    associativity: Associativity,
    nBlocks: number,
    blockSize: number,
    addressWidth: number,
    mainMemory: MainMemory
  ) {
    this.size = size
    this.writeMissPolicy = writeMissPolicy
    this.writeHitPolicy = writeHitPolicy
    this.replacementPolicy = replacementPolicy
    this.associativity = associativity
    this.blockSize = blockSize
    this.addressWidth = addressWidth
    this.mainMemory = mainMemory

    const nSets = nBlocks / associativity
    //cria nSets conjuntos
    this.sets = []
    for (let i = 0; i < nSets; i++) {
      const blocks = []
      for (let j = 0; j < associativity; j++) {
        blocks.push(new CacheBlock(Array(this.blockSize).fill('-'), blockSize, null))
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

  getWriteMissPolicy() {
    return this.writeMissPolicy
  }

  getWriteHitPolicy() {
    return this.writeHitPolicy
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
        blocks[i].setLastAccess()
        return true
      }
    }

    console.log('MISS')
    return false
  }

  write(address: Address, writeByte: number, mainMemory: MainMemory): Boolean {
    const found = this.find(address)
    if (found) {
      console.log('HIT')
      this.writeHitPolicy.write(found, address, writeByte, mainMemory)

      return true
    } else {
      console.log('MISS')
      this.writeMissPolicy.write(this, address, writeByte, mainMemory, this.writeHitPolicy)
      return false
    }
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

  //depois de alterar o bloco, atualiza o lastAccess
  setBlock(address: Address, data: number[]): Boolean {
    const index = address.getIndex()
    const tag = address.getTag()
    const offset = address.getOffset()

    const set = this.sets[index]
    const blocks = set.getBlocks()

    //todo verificar politica de substituição

    //coloca bloco na primeira posição vazia
    let found = false
    for (let i = 0; i < blocks.length; i++) {
      if (!blocks[i].getValid()) {
        // blocks[i] = new CacheBlock(data, this.blockSize, address)
        found = true
        blocks[i].setAddress(address)
        //copiar data para o bloco
        const dataCopy = data.slice()
        blocks[i].setData(dataCopy)
        blocks[i].setValid(true)
        blocks[i].setDirty(false)
        blocks[i].setLastAccess()
        break
      }
    }

    if (!found) {
      //todo verificar politica de substituição
      const indexToReplace = this.replacementPolicy.getBlockIndex(blocks)

      //se o bloco estiver dirty, escreve na memória principal
      if (blocks[indexToReplace].getDirty()) {
        //escrever na memória principal
        if (blocks[indexToReplace].getData()) {
          this.mainMemory
            .find(blocks[indexToReplace].getAddress() as Address)
            ?.setData(blocks[indexToReplace].getData() as number[])

          // remove dirty bit
        }
      }

      blocks[indexToReplace].setAddress(address)
      //copiar data para o bloco
      const dataCopy = data.slice()
      blocks[indexToReplace].setData(dataCopy)
      blocks[indexToReplace].setValid(true)
      blocks[indexToReplace].setDirty(false)
      blocks[indexToReplace].setLastAccess()
    }

    return true
  }
}

export { CacheL1, CacheBlock, CacheSet, Associativity }
