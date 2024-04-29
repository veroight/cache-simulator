<script setup lang="ts">
import { Instruction } from '@/domain/Instruction'

const props = defineProps<{
  instruction: [Instruction, number]
  addressWidth: number
}>()
</script>

<template>
  <div>
    <h2>Next Instruction</h2>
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
        <tr>
          <td>{{ props.instruction[1] + 1 }}</td>
          <td>
            {{
              props.instruction[0]
                .getAddress()
                .getAddress()
                .toString(2)
                .padStart(props.addressWidth, '0')
            }}
          </td>
          <td>{{ props.instruction[0].getOperation() }}</td>
          <td>{{ props.instruction[0].getResult() || '?' }}</td>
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
