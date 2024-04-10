<script setup lang="ts">
import { ref, reactive } from 'vue'
import { CacheL1, Associativity } from '@/domain/Cache'
import { Simulator } from '@/domain/Simulator'
import { Instruction } from '@/domain/Instruction'
import { Address } from '@/domain/Address'
import { WriteAllocate } from '@/domain/Policies'
import { MainMemory } from '@/domain/MainMemory'
import Cache from '@/components/CacheL1.vue'

const cacheL1 = reactive(
  new CacheL1(32, new WriteAllocate(), new WriteAllocate(), Associativity.EIGHT_WAY, 2 ** 4)
)

// setInterval(() => {
//   cacheL1.deleteSet(0)
// }, 6000)

// cacheL1.value.display()
</script>

<template>
  <div class="parent">
    <div class="div1"></div>
    <div class="div2">
      <Cache :associativity="cacheL1.getAssociativity()" :sets="cacheL1.getSets()" />
    </div>
    <div class="div3">
      <Cache :associativity="cacheL1.getAssociativity()" :sets="cacheL1.getSets()" />
    </div>
    <div class="div4"></div>
    <div class="div5"></div>
  </div>

  ola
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
