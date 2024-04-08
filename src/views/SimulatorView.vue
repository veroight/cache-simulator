<script setup lang="ts">
import { ref, reactive } from 'vue'
import { CacheL1, Associativity } from '@/domain/Cache'
import { Simulator } from '@/domain/Simulator'
import { Instruction } from '@/domain/Instruction'
import { Address } from '@/domain/Block'
import { WriteAllocate } from '@/domain/Policies'
import { MainMemory } from '@/domain/MainMemory'
import Cache from '@/components/CacheL1.vue'

const cacheL1 = reactive(
  new CacheL1(32, new WriteAllocate(), new WriteAllocate(), Associativity.FOUR_WAY, 2 ** 10)
)

// setInterval(() => {
//   cacheL1.deleteSet(0)
// }, 6000)

// cacheL1.value.display()
</script>

<template>
  <Cache :associativity="cacheL1.getAssociativity()" :sets="cacheL1.getSets()" />
  ola
</template>
