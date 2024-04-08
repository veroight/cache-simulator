import { Instruction } from './Instruction'
import { CacheL1 } from './Cache'
import { MainMemory } from './MainMemory'

class Simulator {
  private instructions: Instruction[]
  private cacheL1: CacheL1
  private mainMemory: MainMemory

  constructor(instructions: Instruction[], cacheL1: CacheL1, mainMemory: MainMemory) {
    this.instructions = instructions
    this.cacheL1 = cacheL1
    this.mainMemory = mainMemory
  }

  run() {
    this.instructions.forEach((instruction) => {
      console.log(instruction)
    })
  }
}

export { Simulator }
