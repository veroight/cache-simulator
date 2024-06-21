<script setup lang="ts">
import { ref, reactive } from 'vue'
import { CacheL1, Associativity } from '@/domain/Cache'
import { Simulator } from '@/domain/Simulator'
import Cache from '@/components/CacheL1.vue'
import Ram from '@/components/Ram.vue'
import AdressVisualizer from '@/components/AdressVisualizer.vue'
import Header from '@/components/HeaderComponent.vue'
import Configurations from '@/components/Configurations.vue'
import Instructions from '@/components/Instructions.vue'
import Statistics from '@/components/Statistics.vue'
import { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'
import { PlayPauseIcon } from '@heroicons/vue/24/outline'
import { ArrowUturnLeftIcon } from '@heroicons/vue/24/outline'
import { MemoryAccessDTO } from '@/domain/dtos/MemoryAccessDTO'
import Button from 'primevue/button'

let properties = ref(null as PropertiesDTO | null)
let operations = ref(null as MemoryAccessDTO | null)

const state = reactive({
  simulator: null as Simulator | null
})

const handleSuccess = (propertiesDto: PropertiesDTO, memAccessesDto: MemoryAccessDTO) => {
  console.log('handleSuccess')

  handleProperties(propertiesDto)
  handleOperations(memAccessesDto)

  if (properties.value && operations.value) {
    state.simulator = new Simulator(
      operations.value as MemoryAccessDTO,
      properties.value as PropertiesDTO
    )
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
  console.log('handleOperations', memAccessesDto)
  operations.value = memAccessesDto
  // const instructions = [
  //   new Instruction(Operation.READ, new Address(0b001011, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b011010, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b001001, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b000100, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b101011, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b001000, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b000110, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(Operation.READ, new Address(0b011010, addressWidth, nBitsOffset, nBitsIndex)),
  //   new Instruction(
  //     Operation.WRITE,
  //     new Address(0b011010, addressWidth, nBitsOffset, nBitsIndex),
  //     0b00000111
  //   )
  // ]
}
</script>

<template>
  <Header @restartSimulator="handleRestartSimulator" :simulator="state.simulator as Simulator" />

  <div v-show="!state.simulator">
    <Configurations @success="handleSuccess" />
  </div>

  <div class="parent" v-if="state.simulator">
    <div class="div1 p-3">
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

      <!-- <button @click="() => state.simulator?.nextInstruction()">Next instruction</button> -->
    </div>
    <div class="div2" v-if="state.simulator">
      <Cache :cache="state.simulator.getCache() as CacheL1" />
    </div>
    <div class="div3 max-sm:hidden" v-if="state.simulator && properties">
      <Ram
        :nBitsOffset="properties.getOffsetBits()"
        :addressWidth="properties.getAddressSize()"
        :blocks="state.simulator.getMainMemory().getBlocks()"
      />
    </div>

    <div class="div4" v-if="state.simulator">
      <Statistics :statistics="state.simulator.getStatistics()" />
    </div>

    <!-- <div class="div5" v-if="state.simulator">
      <AdressVisualizer
        :address="state.simulator.getCurrentInstruction()[0].getAddress()"
        style="margin-top: 20px"
      />
    </div> -->
    <div class="div6 sticky" v-if="state.simulator">
      <div class="w-full bg-sky-800 h-32 bg-opacity-10 rounded-lg border border-teal-700">
        <div class="flex h-full items-center gap-4 justify-center">
          <div>
            <Button
              @click="
                () => {
                  state.simulator?.runCurrentInstruction()
                  state.simulator?.nextInstruction()
                }
              "
              type="button"
            >
              <div class="flex gap-2">
                <PlayPauseIcon class="-ml-0.5 h-5 w-5" aria-hidden="true" />
                <span>{{ $t('instructions.btn_run_instruction') }}</span>
              </div>
            </Button>
          </div>
          <div>
            <Button label="Restart" @click="handleRestartSimulator" severity="danger">
              <div class="flex gap-2">
                <ArrowUturnLeftIcon class="-ml-0.5 h-5 w-5" aria-hidden="true" />
                <span>{{ $t('global.btn_restart') }}</span>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.div1 {
  grid-area: instructions;
  background-color: #f2e9e929;
}
.div2 {
  grid-area: cache;
}
.div3 {
  grid-area: ram;
}
.div4 {
  grid-area: statistics;
}
.div5 {
  grid-area: explain;
}
.div6 {
  grid-area: controllers;
}

.parent {
  height: calc(100vh - 60px);
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: repeat(5, 1fr);
  grid-column-gap: 2rem;
  grid-row-gap: 2rem;
  justify-items: stretch;

  grid-template-areas:
    '. instructions instructions instructions instructions instructions instructions instructions instructions statistics statistics .'
    '. instructions instructions instructions instructions instructions instructions instructions instructions statistics statistics .'
    '. cache cache cache cache ram ram ram ram explain explain .'
    '. cache cache cache cache ram ram ram ram explain explain .'
    '. . controllers controllers controllers controllers controllers controllers . . . .';
}

/* .div1 {
  grid-area: 1 / 2 / 3 / 9;
  background-color: #f2e9e929;
}
.div2 {
  grid-area: 3 / 2 / 5 / 5;
}
.div3 {
  grid-area: 3 / 6 / 5 / 9;
}
.div4 {
  grid-area: 1 / 9 / 2 / 12;
}
.div5 {
  grid-area: 3 / 9/ 5 / 12;
}
.div6 {
  grid-area: 5 / 3 / 5 / 8;
} */

@media (max-width: 600px) {
  .parent {
    height: auto;
    grid-template-columns: repeat(12, 1fr);
    grid-template-rows: auto auto auto auto auto; /* Define each row to adjust based on content size */
    grid-template-areas:
      'statistics statistics statistics statistics statistics statistics statistics statistics statistics statistics statistics statistics'
      'instructions instructions instructions instructions instructions instructions instructions instructions instructions instructions instructions instructions'
      'cache cache cache cache cache cache cache cache cache cache cache cache'
      'ram ram ram ram ram ram ram ram ram ram ram ram'
      'controllers controllers controllers controllers controllers controllers controllers controllers controllers controllers controllers controllers';
  }

  .div3,
  .div2 {
    height: 200px;
  }
}
</style>
