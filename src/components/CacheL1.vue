<script setup lang="ts">
import { CacheBlock, CacheL1 } from '@/domain/Cache'

const props = defineProps<{
  cache: CacheL1
}>()

const showData = (block: CacheBlock) => {
  alert(block.getData()?.map((data) => data.toString(16)))
}
</script>
<template>
  <div id="cache">
    <h1>Cache</h1>
    <table class="main-table">
      <thead>
        <tr>
          <th>Set</th>
          <th>pos</th>
          <th>Valid</th>
          <th>Dirty</th>
          <th>tag</th>
          <th>Data</th>
          <th>Access</th>
        </tr>
      </thead>
      <tbody>
        <template v-for="set in props.cache.getSets()" :key="set.getIndex()">
          <tr v-for="(block, index) in set.getBlocks()" :key="index">
            <td
              :rowspan="props.cache.getAssociativity()"
              v-if="index % props.cache.getAssociativity() == 0"
            >
              {{
                set.getIndex().toString(2).padStart(Math.log2(props.cache.getSets().length), '0')
              }}
            </td>
            <td>{{ index % props.cache.getAssociativity() }}</td>

            <td>{{ block.getValid() ? '1' : '0' }}</td>
            <td>{{ block.getDirty() ? '1' : '0' }}</td>
            <td>
              {{
                block
                  .getTag()
                  ?.toString(2)
                  .padStart(block.getAddress()?.getNBitsTag() ?? 0, '0') ?? '----'
              }}
            </td>
            <!-- <td class="data">{{ block.getData() || '----' }}</td> -->

            <!-- <td class="data" :style="{ backgroundColor: `#${block.getData()?.[1]}` }">
              {{ block.getData()?.map((data) => data.toString(16)) || '----' }}
            </td> -->

            <!-- botao para mostrar os dados -->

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

            <!-- <td class="data">
              {{ block.getData()?.map((data) => data.toString(16)) || '----' }}
            </td> -->
            <td v-if="block">
              <span v-for="(blockAccess, index) in block.getAccesses()" :key="index">
                {{ blockAccess + 1 }},
              </span>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
#cache {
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
