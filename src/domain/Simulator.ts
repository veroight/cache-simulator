import { Instruction, Operation, Result } from './Instruction'
import { CacheL1 } from './Cache'
import { MainMemory } from './MainMemory'
import { Statistics } from './Statistics'
import { PropertiesDTO } from './dtos/PropertiesDTO'
import { SubsPolicyFactory } from './factories/SubsPolicyFactory'
import { WriteMissPolicyFactory } from './factories/WriteMissPolicyFactory'
import { WriteHitPolicyFactory } from './factories/WriteHitPolicyFactory'
import type { MemoryAccessDTO } from './dtos/MemoryAccessDTO'
import { Address } from './Address'
import { DMA } from '@/domain/Policies'
import Properties from '@/components/Properties.vue'

class Simulator {
  private instructions: Instruction[]
  private cacheL1: CacheL1
  private mainMemory: MainMemory
  private currentInstructionIndex: number
  private statistics: Statistics
  private propertiesDTO: PropertiesDTO

  constructor(operations: MemoryAccessDTO, properties: PropertiesDTO) {
    //last block in memory is equal to all 1s in tag and index
    const blockAdressBits = properties.getAddressSize() - properties.getOffsetBits()

    const ram = new MainMemory(
      2 ** blockAdressBits,
      properties.getBlockSize(),
      properties.getAddressSize()
    )

    const cacheL1 = new CacheL1(
      // properties.getCacheSize(),
      properties.getBlockNumber() * properties.getBlockSize(),
      WriteMissPolicyFactory.create(properties.getWriteMissPolicy()),
      WriteHitPolicyFactory.create(properties.getWriteHitPolicy()),
      SubsPolicyFactory.create(properties.getReplacementPolicy()),
      properties.getAssociativity(),
      properties.getBlockNumber(),
      properties.getBlockSize(),
      properties.getAddressSize(),
      ram
    )

    this.instructions = []
    this.setInstructions(operations, properties)

    this.cacheL1 = cacheL1
    this.mainMemory = ram
    this.currentInstructionIndex = 0
    this.statistics = new Statistics()

    this.propertiesDTO = properties
  }

  run() {
    this.instructions.forEach((instruction) => {
      console.log(instruction)
    })
  }

  runCurrentInstruction() {
    if (this.instructions[this.currentInstructionIndex].getResult() !== null) {
      // If the instruction has already been executed
      return
    }

    const currentInstruction = this.instructions[this.currentInstructionIndex]

    switch (currentInstruction.getOperation()) {
      case Operation.READ: {
        if (currentInstruction.getIsDma()) {
          DMA.read(this.cacheL1, currentInstruction.getAddress(), this.mainMemory)

          this.instructions[this.currentInstructionIndex].setResult(Result.DMA)

          const block = this.mainMemory.find(currentInstruction.getAddress())
          block?.addAccess(this.currentInstructionIndex)
        } else {
          const hit = this.cacheL1.read(currentInstruction.getAddress())

          if (hit) {
            console.log('HIT')
            this.instructions[this.currentInstructionIndex].setResult(Result.HIT)
            this.statistics.incrementHits()
          } else {
            console.log('MISS')
            this.instructions[this.currentInstructionIndex].setResult(Result.MISS)
            this.statistics.incrementMisses()
            const block = this.mainMemory.find(currentInstruction.getAddress())
            if (block) {
              const data = block.getData()

              //adicionar acesso ao bloco
              block.addAccess(this.currentInstructionIndex)

              if (data) {
                this.cacheL1.setBlock(currentInstruction.getAddress(), data)
              }
            }
          }
          // set the visit index to the block visited indexes
          this.cacheL1
            .find(currentInstruction.getAddress())
            ?.addAccess(this.currentInstructionIndex)
        }
        break
      }
      case Operation.WRITE: {
        if (currentInstruction.getIsDma()) {
          DMA.write(
            this.cacheL1,
            currentInstruction.getAddress(),
            currentInstruction.getWriteByte() as number,
            this.mainMemory
          )

          this.instructions[this.currentInstructionIndex].setResult(Result.DMA)

          const block = this.mainMemory.find(currentInstruction.getAddress())
          block?.addAccess(this.currentInstructionIndex)
        } else {
          const hit = this.cacheL1.write(
            currentInstruction.getAddress(),
            currentInstruction.getWriteByte() as number,
            this.mainMemory
          )

          if (hit) {
            console.log('HIT')

            this.instructions[this.currentInstructionIndex].setResult(Result.HIT)
            this.statistics.incrementHits()
          } else {
            console.log('MISS')

            //adicionar acesso ao bloco
            const block = this.mainMemory.find(currentInstruction.getAddress())
            block?.addAccess(this.currentInstructionIndex)

            this.instructions[this.currentInstructionIndex].setResult(Result.MISS)
            this.statistics.incrementMisses()
          }

          this.cacheL1
            .find(currentInstruction.getAddress())
            ?.addAccess(this.currentInstructionIndex)

          if (this.propertiesDTO.getWriteHitPolicy() !== 'WriteBack') {
            //so nesta situacao nao ha acesso a memoria
            const block = this.mainMemory.find(currentInstruction.getAddress())
            block?.addAccess(this.currentInstructionIndex)
          }
        }
        break
      }
    }
  }

  getCurrentInstruction(): [Instruction, number] {
    return [this.instructions[this.currentInstructionIndex], this.currentInstructionIndex]
  }

  nextInstruction() {
    if (this.currentInstructionIndex !== this.instructions.length - 1) {
      this.currentInstructionIndex++
    }
  }

  getStatistics() {
    return this.statistics
  }

  getCache() {
    return this.cacheL1
  }

  getMainMemory() {
    return this.mainMemory
  }

  getInstructions() {
    return this.instructions
  }

  getCurrentInstructionIndex() {
    return this.currentInstructionIndex
  }

  setInstructions(operations: MemoryAccessDTO, properties: PropertiesDTO) {
    operations.getOperations().forEach((access) => {
      this.instructions.push(
        new Instruction(
          access.operation,
          new Address(
            access.address,
            properties.getAddressSize(),
            properties.getOffsetBits(),
            properties.getIndexBits()
          ),
          access.isDma,
          access.byteToWrite
        )
      )
    })
  }
}

export { Simulator }
