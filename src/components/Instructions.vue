<script setup lang="ts">
import { Instruction, Operation } from '@/domain/Instruction'

const props = defineProps<{
  instructions: Instruction[]
  addressWidth: number
  currentInstructionIndex: number
}>()
</script>

<template>
  <div>
    <h2>{{ $t('instructions.title') }}</h2>
    <table>
      <thead>
        <tr>
          <th>{{ $t('instructions.header_access') }}</th>
          <th>{{ $t('instructions.header_address') }}</th>
          <th>{{ $t('instructions.header_instruction') }}</th>
          <th>{{ $t('instructions.header_byte') }}</th>
          <th>{{ $t('instructions.header_result') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(instruction, index) in props.instructions"
          :key="index"
          :class="{
            'current-instruction': index == props.currentInstructionIndex,
            'runned-instruction': index < props.currentInstructionIndex
          }"
        >
          <td>{{ index + 1 }}</td>
          <td>
            {{
              instruction.getAddress().getAddress().toString(2).padStart(props.addressWidth, '0')
            }}
          </td>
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
</template>

<style scoped>
table {
  border-collapse: separate;
  border-spacing: 0;
  width: 100%;
  height: 100%;
  overflow: auto;
}

table tr th,
table tr td {
  border-right: 1px solid #bbb;
  border-bottom: 1px solid #bbb;
  padding: 5px;
}

.red-text {
  color: red;
}

.current-instruction {
  font-weight: bold;
  background-color: #f9f9f9;
}

.runned-instruction {
  color: #999;
}
</style>
