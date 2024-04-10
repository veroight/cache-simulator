import { Instruction, Operation } from './Instruction'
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

  runNextInstruction() {
    console.log(this.instructions[this.currentInstructionIndex])

    const currentInstruction = this.instructions[this.currentInstructionIndex]

    if (currentInstruction.getOperation() === Operation.READ) {
      this.cacheL1.read(currentInstruction.getAddress())
    }

    if (this.currentInstructionIndex !== this.instructions.length - 1) {
      // this.currentInstructionIndex++
    }
  }

  getNextInstruction() {
    return this.instructions[this.currentInstructionIndex]
  }
}

export { Simulator }
