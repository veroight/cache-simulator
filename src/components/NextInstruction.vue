<script setup lang="ts">
import { Instruction } from '@/domain/Instruction'

const props = defineProps<{
  instruction: Instruction
}>()
</script>

<template>
  <div>
    <h2>Next Instruction</h2>
    <table>
      <head>
        <tr>
          <th>Address</th>
          <th>Instruction</th>
          <th>Result</th>
        </tr>
      </head>
      <tbody>
        <tr>
          <td>{{ props.instruction.getAddress().getAddress() }}</td>
          <td>{{ props.instruction.getOperation() }}</td>
          <td>{{ props.instruction.getResult() || '?' }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
table {
  border-collapse: separate;
  border-spacing: 0;
  min-width: 350px;
}

table tr th,
table tr td {
  border-right: 1px solid #bbb;
  border-bottom: 1px solid #bbb;
  padding: 5px;
}
</style>
