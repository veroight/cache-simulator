import { Instruction, Operation, Result } from './Instruction'
import { CacheL1 } from './Cache'
import { MainMemory } from './MainMemory'
import { Statistic } from './Statistic'

class Simulator {
  private instructions: Instruction[]
  private cacheL1: CacheL1
  private mainMemory: MainMemory
  private currentInstructionIndex: number
  private statistic: Statistic

  constructor(instructions: Instruction[], cacheL1: CacheL1, mainMemory: MainMemory) {
    this.instructions = instructions
    this.cacheL1 = cacheL1
    this.mainMemory = mainMemory
    this.currentInstructionIndex = 0
    this.statistic = new Statistic()
  }

  run() {
    this.instructions.forEach((instruction) => {
      console.log(instruction)
    })
  }

  runNextInstruction() {
    console.log(this.instructions[this.currentInstructionIndex])

    const currentInstruction = this.instructions[this.currentInstructionIndex]

    if (currentInstruction.getOperation() === Operation.READ) {
      const hit = this.cacheL1.read(currentInstruction.getAddress())

      if (hit) {
        console.log('HIT')
        this.instructions[this.currentInstructionIndex].setResult(Result.HIT)
        this.statistic.incrementHits()
      } else {
        console.log('MISS')
        this.instructions[this.currentInstructionIndex].setResult(Result.MISS)
        this.statistic.incrementMisses()
        const block = this.mainMemory.find(currentInstruction.getAddress())
        if (block) {
          const data = block.getData()
          if (data) {
            this.cacheL1.setBlock(currentInstruction.getAddress(), data)
          }
        }
      }
    }

    if (this.currentInstructionIndex !== this.instructions.length - 1) {
      this.currentInstructionIndex++
    }
  }

  getNextInstruction() {
    return this.instructions[this.currentInstructionIndex]
  }

  getStatistic() {
    return this.statistic
  }
}

export { Simulator }
