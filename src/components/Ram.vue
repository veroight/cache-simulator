<script setup lang="ts">
import { MemoryBlock } from '@/domain/MainMemory'

const props = defineProps<{
  blocks: MemoryBlock[]
  nBitsOffset: number
  addressWidth: number
}>()

const showData = (block: MemoryBlock) => {
  alert(block.getData()?.map((data) => data.toString(16)))
}
</script>

<template>
  <!-- tabela de blocos -->
  <div id="memory">
    <h1>Memory</h1>
    <table>
      <thead>
        <tr>
          <th>Block</th>
          <th>Data</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(block, index) in props.blocks" :key="index">
          <td>
            {{
              block
                .getAddress()
                ?.getBlockAddress()
                .toString(2)
                .padStart(props.addressWidth - props.nBitsOffset, '0')
            }}
          </td>
          <!-- <td :style="{ backgroundColor: `#${block.getData()?.[1]}` }">{{ block.getData()?.[0] }}</td> -->

          <td>
            <button @click="showData(block)">Show Data</button>
          </td>

          <!-- <table id="data">
            <tr>
              <td v-for="(data, index) in block.getData()" :key="index">
                {{ data.toString(16) }}
              </td>
            </tr>
          </table> -->
          <!-- <td>{{ block.getData()?.map((data) => data.toString(16)) }}</td> -->
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
#memory {
  height: 400px;
  overflow-y: auto;
}

#data td {
  text-align: center;
  max-width: 1px;
}
table {
  border-collapse: separate;
  border-spacing: 0;
  width: 100%;
}
table tr th,
table tr td {
  border-right: 1px solid #bbb;
  border-bottom: 1px solid #bbb;
  padding: 5px;
}
table tr th:first-child,
table tr td:first-child {
  border-left: 1px solid #bbb;
}
table tr th {
  background: #eee;
  border-top: 1px solid #bbb;
  text-align: left;
}

/* top-left border-radius */
table tr:first-child th:first-child {
  border-top-left-radius: 6px;
}

/* top-right border-radius */
table tr:first-child th:last-child {
  border-top-right-radius: 6px;
}

/* bottom-left border-radius */
table tr:last-child td:first-child {
  border-bottom-left-radius: 6px;
}

/* bottom-right border-radius */
table tr:last-child td:last-child {
  border-bottom-right-radius: 6px;
}
/* table .data {
  background-color: white;
} */

/* Estilizando a barra de rolagem para todos os elementos e para o viewport */
::-webkit-scrollbar {
  width: 12px; /* largura da barra de rolagem vertical */
  height: 12px; /* altura da barra de rolagem horizontal */
}

::-webkit-scrollbar-track {
  background-color: #f1f1f1; /* cor de fundo da trilha da barra de rolagem */
}

::-webkit-scrollbar-thumb {
  background-color: #888; /* cor da barra de rolagem */
}

::-webkit-scrollbar-thumb:hover {
  background-color: #555; /* cor da barra de rolagem ao passar o mouse */
}
</style>
