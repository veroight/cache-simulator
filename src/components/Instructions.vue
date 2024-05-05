<script setup lang="ts">
import { Instruction } from '@/domain/Instruction'

const props = defineProps<{
  instructions: Instruction[]
  addressWidth: number
  currentInstructionIndex: number
}>()
</script>

<template>
  <div>
    <h2>Instructions</h2>
    <table>
      <thead>
        <tr>
          <th>Access</th>
          <th>Address</th>
          <th>Instruction</th>
          <th>Result</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(instruction, index) in props.instructions"
          :key="index"
          :class="{ 'red-text': index == props.currentInstructionIndex }"
        >
          <td>{{ index + 1 }}</td>
          <td>
            {{
              instruction.getAddress().getAddress().toString(2).padStart(props.addressWidth, '0')
            }}
          </td>
          <td>{{ instruction.getOperation() }}</td>
          <td>{{ instruction.getResult() || '?' }}</td>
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
</style>
