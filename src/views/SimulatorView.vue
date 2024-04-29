<script setup lang="ts">
import { ref, reactive } from 'vue'
import { CacheL1, Associativity } from '@/domain/Cache'
import { Simulator } from '@/domain/Simulator'
import { Instruction } from '@/domain/Instruction'
import { Address } from '@/domain/Address'
import { FIFO, LRU, Random, WriteAllocate } from '@/domain/Policies'
import { MainMemory } from '@/domain/MainMemory'
import Cache from '@/components/CacheL1.vue'
import Ram from '@/components/Ram.vue'
import { Operation } from '@/domain/Instruction'
import NextInstruction from '@/components/NextInstruction.vue'
import AdressVisualizer from '@/components/AdressVisualizer.vue'
import Statistics from '@/components/Statistics.vue'
import Properties from '@/components/Properties.vue'
import { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'

const addressWidth = 6

const nBlocksCache = 2 ** 3

const blockSize = 2 ** 2

const cacheL1 = reactive(
  new CacheL1(
    32,
    new WriteAllocate(),
    new WriteAllocate(),
    new Random([0.11, 0.03, 0.55]),
    Associativity.TWO_WAY,
    nBlocksCache,
    2 ** 4,
    addressWidth
  )
)
const ram = reactive(new MainMemory(2 ** 4, 2 ** 4, blockSize, addressWidth))

const nBitsOffset = Math.log2(blockSize)
const nSets = nBlocksCache / cacheL1.getAssociativity()
const nBitsIndex = Math.log2(nSets)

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

const simulator = reactive(new Simulator(instructions, cacheL1 as CacheL1, ram as MainMemory))

console.log('nBitsTag', addressWidth - nBitsOffset - nBitsIndex)
console.log('nBitsIndex', nBitsIndex)
console.log('nBitsOffset', nBitsOffset)

const a = new Address(0b00011001, addressWidth, nBitsOffset, nBitsIndex)

console.log('address', a.getAddress().toString(2).padStart(addressWidth, '0'))
console.log('tag', a.getTag())
console.log('index', a.getIndex())
console.log('blockaddress', a.getBlockAddress())
console.log('offset', a.getOffset())

const handleProperties = (properties: PropertiesDTO) => {
  console.log('Properties', properties)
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
  <div>
    <Properties @properties="handleProperties" />
  </div>
  <div class="parent">
    <div class="div1">
      <button @click="() => simulator.runCurrentInstruction()">run current instruction</button>
      <button @click="() => simulator.nextInstruction()">Next instruction</button>
      <NextInstruction
        :addressWidth="addressWidth"
        :instruction="simulator.getCurrentInstruction()"
      />
      <AdressVisualizer :address="simulator.getCurrentInstruction()[0].getAddress()" />
    </div>
    <div class="div2">
      <Cache :cache="cacheL1 as CacheL1" />
    </div>
    <div class="div3">
      <Ram :nBitsOffset="nBitsOffset" :addressWidth="addressWidth" :blocks="ram.getBlocks()" />
    </div>
    <div class="div4"></div>
    <div class="div5">
      <Statistics :statistics="simulator.getStatistics()" />
    </div>
  </div>
</template>

<style scoped>
.parent {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(5, 1fr);
  grid-column-gap: 0px;
  grid-row-gap: 0px;
  max-height: 100vh;
}

.div1 {
  grid-area: 1 / 1 / 2 / 4;
}
.div2 {
  grid-area: 3 / 2 / 4 / 3;
}
.div3 {
  grid-area: 3 / 4 / 4 / 5;
}
.div4 {
  grid-area: 5 / 2 / 6 / 5;
}
.div5 {
  grid-area: 1 / 5 / 2 / 6;
}
</style>
