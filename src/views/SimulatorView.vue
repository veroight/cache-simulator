<script setup lang="ts">
import { ref, reactive } from 'vue'
import { CacheL1, Associativity } from '@/domain/Cache'
import { Simulator } from '@/domain/Simulator'
import { Instruction } from '@/domain/Instruction'
import { Address } from '@/domain/Address'
import Cache from '@/components/CacheL1.vue'
import Ram from '@/components/Ram.vue'
import { Operation } from '@/domain/Instruction'
import NextInstruction from '@/components/NextInstruction.vue'
import AdressVisualizer from '@/components/AdressVisualizer.vue'
import Instructions from '@/components/Instructions.vue'
import Statistics from '@/components/Statistics.vue'
import Properties from '@/components/Properties.vue'
import { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'

// const addressWidth = 6

// const nBlocksCache = 2 ** 3

// const blockSize = 2 ** 2

// const cacheL1 = reactive(
//   new CacheL1(
//     32,
//     new WriteAllocate(),
//     new WriteAllocate(),x
//     new Random([0.11, 0.03, 0.55]),
//     Associativity.TWO_WAY,
//     nBlocksCache,
//     2 ** 4,
//     addressWidth
//   )
// )
// const ram = reactive(new MainMemory(2 ** 4, 2 ** 4, blockSize, addressWidth))

// const nBitsOffset = Math.log2(blockSize)
// const nSets = nBlocksCache / 2
// const nBitsIndex = Math.log2(nSets)

let properties = ref(new PropertiesDTO(8, 8, 8, 0, 2, 'LRU', 'WriteAllocate', 'WriteAllocate'))

// console.log('nBitsTag', addressWidth - nBitsOffset - nBitsIndex)
// console.log('nBitsIndex', nBitsIndex)
// console.log('nBitsOffset', nBitsOffset)

// console.log('address', a.getAddress().toString(2).padStart(addressWidth, '0'))
// console.log('tag', a.getTag())
// console.log('index', a.getIndex())
// console.log('blockaddress', a.getBlockAddress())
// console.log('offset', a.getOffset())

const state = reactive({
  simulator: null as Simulator | null
})

const handleProperties = (propertiesDto: PropertiesDTO) => {
  console.log('handleProperties', propertiesDto)
  properties.value = propertiesDto

  const nBitsOffset = Math.log2(properties.value.getBlockSize())
  const nSets = properties.value.getBlockNumber() / properties.value.getAssociativity()
  const nBitsIndex = Math.log2(nSets)
  const addressWidth = properties.value.getAddressSize()

  console.log('nBitsOffset', nBitsOffset)
  console.log('nBitsIndex', nBitsIndex)
  console.log('addressWidth', addressWidth)

  const instructions = [
    new Instruction(Operation.READ, new Address(0b001011, addressWidth, nBitsOffset, nBitsIndex)),
    new Instruction(Operation.READ, new Address(0b011010, addressWidth, nBitsOffset, nBitsIndex)),
    new Instruction(Operation.READ, new Address(0b001001, addressWidth, nBitsOffset, nBitsIndex)),
    new Instruction(Operation.READ, new Address(0b000100, addressWidth, nBitsOffset, nBitsIndex)),
    new Instruction(Operation.READ, new Address(0b101011, addressWidth, nBitsOffset, nBitsIndex)),
    new Instruction(Operation.READ, new Address(0b001000, addressWidth, nBitsOffset, nBitsIndex)),
    new Instruction(Operation.READ, new Address(0b000110, addressWidth, nBitsOffset, nBitsIndex)),
    new Instruction(Operation.READ, new Address(0b011010, addressWidth, nBitsOffset, nBitsIndex))
  ]

  state.simulator = new Simulator(instructions, propertiesDto)
}

// setTimeout(() => {
//   cacheL1.setBlock(new Address(0b00000000, addressWidth, nBitsOffset, nBitsIndex), [1, 2, 3])
// }, 2000)
// setTimeout(() => {
//   cacheL1.setBlock(new Address(0b00110000, addressWidth, nBitsOffset, nBitsIndex), [1, 2, 3])
// }, 4000)

// setTimeout(() => {
//   cacheL1.setBlock(new Address(0b00111000, addressWidth, nBitsOffset, nBitsIndex), [1, 2, 3])
// }, 5000)

// setTimeout(() => {
//   cacheL1.setBlock(new Address(0b00001000, addressWidth, nBitsOffset, nBitsIndex), [1, 2, 3])
// }, 6000)
</script>

<template>
  <div class="parent">
    <div class="div1" v-if="state.simulator">
      <!-- <NextInstruction
        :addressWidth="properties.getAddressSize()"
        :instruction="state.simulator.getCurrentInstruction()"
      /> -->

      <Instructions
        :instructions="state.simulator.getInstructions()"
        :addressWidth="properties.getAddressSize()"
        :currentInstructionIndex="state.simulator.getCurrentInstructionIndex()"
      />

      <button
        @click="
          () => {
            state.simulator?.runCurrentInstruction()
            state.simulator?.nextInstruction()
          }
        "
      >
        run current instruction
      </button>
      <!-- <button @click="() => state.simulator?.nextInstruction()">Next instruction</button> -->

      <AdressVisualizer
        :address="state.simulator.getCurrentInstruction()[0].getAddress()"
        style="margin-top: 20px"
      />
    </div>
    <div class="div2" v-if="state.simulator">
      <Cache :cache="state.simulator.getCache() as CacheL1" />
    </div>
    <div class="div3" v-if="state.simulator">
      <Ram
        :nBitsOffset="properties.getOffsetBits()"
        :addressWidth="properties.getAddressSize()"
        :blocks="state.simulator.getMainMemory().getBlocks()"
      />
    </div>
    <div class="div4">
      <Properties @properties="handleProperties" />
    </div>
    <div class="div5" v-if="state.simulator">
      <Statistics :statistics="state.simulator.getStatistics()" />
    </div>
  </div>
</template>

<style scoped>
.parent {
  height: 100vh;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: repeat(4, 1fr);
  grid-column-gap: 0px;
  grid-row-gap: 0px;
}

.div1 {
  grid-area: 1 / 2 / 3 / 9;
}
.div2 {
  grid-area: 3 / 2 / 5 / 5;
}
.div3 {
  grid-area: 3 / 6 / 5 / 9;
}
.div4 {
  grid-area: 1 / 10 / 2 / 13;
}
.div5 {
  grid-area: 3 / 10 / 5 / 13;
}
</style>
