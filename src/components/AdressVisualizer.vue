<script setup lang="ts">
import { Address } from '@/domain/Address'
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
          <td>
            {{
              address.getNBitsTag() > 0
                ? address.getTag().toString(2).padStart(address.getNBitsTag(), '0')
                : '---'
            }}
          </td>
          <td>
            {{
              address.getNBitsIndex() > 0
                ? address.getIndex().toString(2).padStart(address.getNBitsIndex(), '0')
                : '---'
            }}
          </td>
          <td>{{ address.getOffset().toString(2).padStart(address.getNBitsOffset(), '0') }}</td>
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
