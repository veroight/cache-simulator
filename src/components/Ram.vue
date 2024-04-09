<script setup lang="ts">
import { MemoryBlock } from '@/domain/MainMemory'

const props = defineProps<{ blocks: MemoryBlock[] }>()
</script>

<template>
  <!-- tabela de blocos -->
  <table>
    <thead>
      <tr>
        <th>Block</th>
        <th>Content</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="block in props.blocks" :key="block.id">
        <td>{{ block.getAdress().getBlockAddress() }}</td>
        <td>{{ block.getData() }}</td>
      </tr>
    </tbody>
  </table>
</template>
