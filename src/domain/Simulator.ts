import { Instruction, Operation, Result } from './Instruction'
import { CacheL1 } from './Cache'
import { MainMemory } from './MainMemory'

class Simulator {
  private instructions: Instruction[]
  private cacheL1: CacheL1
  private mainMemory: MainMemory
  private currentInstructionIndex: number

  constructor(instructions: Instruction[], cacheL1: CacheL1, mainMemory: MainMemory) {
    this.instructions = instructions
    this.cacheL1 = cacheL1
    this.mainMemory = mainMemory
    this.currentInstructionIndex = 0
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

    if (currentInstruction.getOperation() === Operation.READ) {
      const hit = this.cacheL1.read(currentInstruction.getAddress())

      if (hit) {
        console.log('HIT')
        this.instructions[this.currentInstructionIndex].setResult(Result.HIT)
      } else {
        console.log('MISS')
        this.instructions[this.currentInstructionIndex].setResult(Result.MISS)
        const block = this.mainMemory.find(currentInstruction.getAddress())
        if (block) {
          const data = block.getData()
          if (data) {
            this.cacheL1.setBlock(currentInstruction.getAddress(), data)
          }
        }
      }
    }
  }

  getCurrentInstruction() {
    return this.instructions[this.currentInstructionIndex]
  }

  nextInstruction() {
    if (this.currentInstructionIndex !== this.instructions.length - 1) {
      this.currentInstructionIndex++
    }
  }
}

export { Simulator }
