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
import Header from '@/components/HeaderComponent.vue'
import Configurations from '@/components/Configurations.vue'
import Instructions from '@/components/Instructions.vue'
import Statistics from '@/components/Statistics.vue'
import Properties from '@/components/Properties.vue'
import { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'
import { PlayIcon } from '@heroicons/vue/24/outline'
import type { MemoryAccessDTO } from '@/domain/dtos/MemoryAccessDTO'

let properties = ref(null as PropertiesDTO | null)
let operations = ref([] as Instruction[])

const state = reactive({
  simulator: null as Simulator | null
})

const handleSuccess = (propertiesDto: PropertiesDTO, memAccessesDto: MemoryAccessDTO) => {
  handleProperties(propertiesDto)
  handleOperations(memAccessesDto)
  if (properties.value && operations.value.length > 0) {
    console.log('handleSuccess')
    console.log('properties', properties.value)
    console.log('operations', operations.value)
    //state.simulator = new Simulator(operations.value., properties.value)
  }
}

const handleRestartSimulator = () => {
  console.log('handleRestartSimulator')
  state.simulator = null
}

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
}

const handleOperations = (memAccessesDto: MemoryAccessDTO) => {
  console.log('handleOperations')

  const instructions: Instruction[] = []
  const addressWidth = properties.value ? properties.value.getAddressSize() : 0
  const nBitsOffset = properties.value ? properties.value.getOffsetBits() : 0
  const nBitsIndex = properties.value ? properties.value.getIndexBits() : 0

  console.log('droga', memAccessesDto)
  memAccessesDto.getOperations().forEach((access) => {
    instructions.push(
      new Instruction(access[1], new Address(access[0], addressWidth, nBitsOffset, nBitsIndex))
    )
  })

  operations.value = instructions

  // const instructions = [
  //   new Instruction(Operation.READ, new Address(0b001011, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b011010, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b001001, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b000100, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b101011, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b001000, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b000110, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b011010, addressWidth, nBitsOffset, nBitsIndex))
  // ]
}
</script>

<template>
  <Header @restartSimulator="handleRestartSimulator" :simulator="state.simulator as Simulator" />

  <Configurations v-if="!state.simulator" @success="handleSuccess" />

  <div class="parent">
    <div class="div1" v-if="state.simulator">
      <!-- <NextInstruction
        :addressWidth="properties.getAddressSize()"
        :instruction="state.simulator.getCurrentInstruction()"
      /> -->
      <Instructions
        v-if="properties"
        :instructions="state.simulator.getInstructions()"
        :addressWidth="properties.getAddressSize()"
        :currentInstructionIndex="state.simulator.getCurrentInstructionIndex()"
      />

      <div>
        <button
          @click="
            () => {
              state.simulator?.runCurrentInstruction()
              state.simulator?.nextInstruction()
            }
          "
          type="button"
          class="inline-flex items-center gap-x-1.5 rounded-md bg-indigo-600 px-2.5 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <PlayIcon class="-ml-0.5 h-5 w-5" aria-hidden="true" />
          {{ $t('instructions.btn_run_instruction') }}
        </button>
      </div>
      <!-- <button @click="() => state.simulator?.nextInstruction()">Next instruction</button> -->
    </div>
    <div class="div2" v-if="state.simulator">
      <Cache :cache="state.simulator.getCache() as CacheL1" />
    </div>
    <div class="div3" v-if="state.simulator && properties">
      <Ram
        :nBitsOffset="properties.getOffsetBits()"
        :addressWidth="properties.getAddressSize()"
        :blocks="state.simulator.getMainMemory().getBlocks()"
      />
    </div>

    <div class="div4" v-if="state.simulator">
      <Statistics :statistics="state.simulator.getStatistics()" />
    </div>
    <div class="div5" v-if="state.simulator">
      <AdressVisualizer
        :address="state.simulator.getCurrentInstruction()[0].getAddress()"
        style="margin-top: 20px"
      />
    </div>
  </div>
</template>

<style scoped>
.parent {
  max-height: 100vh;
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
