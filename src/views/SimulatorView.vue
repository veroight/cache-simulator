<script setup lang="ts">
import { ref, reactive } from 'vue'
import { CacheL1, Associativity } from '@/domain/Cache'
import { Simulator } from '@/domain/Simulator'
import { Instruction } from '@/domain/Instruction'
import { Address } from '@/domain/Block'
import { WriteAllocate } from '@/domain/Policies'
import { MainMemory } from '@/domain/MainMemory'
import Cache from '@/components/CacheL1.vue'
import Ram from '@/components/Ram.vue'
import { Operation } from '@/domain/Instruction'

const cacheL1 = reactive(
  new CacheL1(32, new WriteAllocate(), new WriteAllocate(), Associativity.TWO_WAY, 2 ** 4)
)
const ram = reactive(new MainMemory(2 ** 4, 2 ** 4))

const instructions = [
  new Instruction(Operation.READ, new Address(0, 2)),
  new Instruction(Operation.READ, new Address(1, 2))
]

const simulator = reactive(new Simulator(instructions, cacheL1 as CacheL1, ram as MainMemory))
</script>

<template>
  <div class="parent">
    <div class="div1">
      <button @click="() => simulator.runNextInstruction()">run instruction</button>
    </div>
    <div class="div2">
      <Cache :cache="cacheL1 as CacheL1" />
    </div>
    <div class="div3">
      <Ram :blocks="ram.getBlocks()" />
    </div>
    <div class="div4"></div>
    <div class="div5"></div>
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
