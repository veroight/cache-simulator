<script setup lang="ts">
import { Address } from '@/domain/Block'
import { ref, reactive } from 'vue'

const props = defineProps<{
  address: Address
}>()
</script>

<template>
  <div>
    <table>
      <thead>
        <tr>
          <th>Tag</th>
          <th>Index</th>
          <th>Offset</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{{ address.getTag() }}</td>
          <td>{{ address.getIndex() }}</td>
          <td>{{ address.getOffset() }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
/* bordas */

th,
td {
  border: 1px solid black;
  text-align: center;
}
</style>
å
