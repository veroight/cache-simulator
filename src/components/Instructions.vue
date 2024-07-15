<script setup lang="ts">
import { Instruction, Operation } from '@/domain/Instruction'

const props = defineProps<{
  instructions: Instruction[]
  addressWidth: number
  currentInstructionIndex: number
}>()

//computed
const lineVertical = '<span class="border-l-2 border-dashed border-gray-500"></span>'
const space = '<span class="w-2 pl-2"> </span>'

const formattedAddress = (instruction: Instruction) => {
  return (
    lineVertical +
    (instruction.getAddress().getNBitsTag() > 0
      ? instruction
          .getAddress()
          .getTag()
          .toString(2)
          .padStart(instruction.getAddress().getNBitsTag(), '0')
      : space) +
    lineVertical +
    (instruction.getAddress().getNBitsIndex() > 0
      ? instruction
          .getAddress()
          .getIndex()
          .toString(2)
          .padStart(instruction.getAddress().getNBitsIndex(), '0')
      : space) +
    lineVertical +
    (instruction.getAddress().getNBitsOffset() > 0
      ? instruction
          .getAddress()
          .getOffset()
          .toString(2)
          .padStart(instruction.getAddress().getNBitsOffset(), '0')
      : space) +
    lineVertical
  )
}
</script>

<template>
  <div class="h-full">
    <h2 class="text-xl font-bold">{{ $t('instructions.title') }}</h2>
    <div class="instructions">
      <table>
        <thead>
          <tr>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:pl-6 lg:pl-8"
            >
              {{ $t('instructions.header_access') }}
            </th>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:pl-6 lg:pl-8"
            >
              {{ $t('instructions.header_address') }}(tag, index, offset)
            </th>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:pl-6 lg:pl-8"
            >
              {{ $t('instructions.header_instruction') }}
            </th>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:pl-6 lg:pl-8"
            >
              {{ $t('instructions.header_byte') }}
            </th>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:pl-6 lg:pl-8"
            >
              {{ $t('instructions.header_result') }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(instruction, index) in props.instructions"
            :key="index"
            :class="{
              'current-instruction':
                index == props.currentInstructionIndex && instruction.getResult() == null,
              'runned-instruction': instruction.getResult() != null
            }"
          >
            <td>{{ index + 1 }}</td>

            <td v-html="formattedAddress(instruction)"></td>
            <td>
              {{ $t(`operation.${instruction.getOperation()}`) }}
              {{ instruction.getIsDma() ? `(${$t('operation.DMA')})` : '' }}
            </td>
            <td>
              {{
                instruction.getOperation() == Operation.WRITE
                  ? '0x' + instruction.getWriteByte()?.toString(16)
                  : '-'
              }}
            </td>
            <td>
              {{ instruction.getResult() != null ? $t(`result.${instruction.getResult()}`) : '?' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.instructions {
  overflow-y: scroll;
  overflow-x: scroll;
  height: 90%;
}
table {
  border-collapse: separate;
  border-spacing: 0;
  width: 100%;
  /* height: 100%; */
  overflow: auto;
}

table tr th,
table tr td {
  border-right: 1px solid #bbb;
  border-bottom: 1px solid #bbb;
  padding: 5px;
}

.current-instruction {
  font-weight: bold;
  background-color: #f9f9f9;
}

.runned-instruction {
  color: #999;
}
</style>
