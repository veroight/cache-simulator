<script setup lang="ts">
import { CacheSet } from '@/domain/Cache'

const props = defineProps<{
  associativity: number
  sets: CacheSet[]
}>()
</script>
<template>
  <table class="main-table">
    <thead>
      <tr>
        <th>Set</th>
        <th>Valid</th>
        <th>Dirty</th>
        <th>Data</th>
      </tr>
    </thead>
    <tbody>
      <template v-for="set in props.sets" :key="set.getIndex()">
        <tr v-for="(block, index) in set.getBlocks()" :key="block.getTag()">
          <td :rowspan="props.associativity" v-if="index % props.associativity == 0">
            Set {{ set.getIndex() }}
          </td>
          <td>{{ block.getValid() }}</td>
          <td>{{ block.getDirty() }}</td>
          <td class="data">{{ block.getData() }}</td>
        </tr>
      </template>
    </tbody>
  </table>

  <!-- <table class="main-table">
      <thead>
        <tr>
          <th colspan="2">Set</th>
          <th>Blocks</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="set in props.sets" :key="set.getIndex()">
          <td>Set {{ set.getIndex() }}</td>
          <td>
            <tbody>
              <tr v-for="block in set.getBlocks()" :key="block.getTag()">
                <td>{{ block.getTag() }}</td>
                <td>{{ block.getValid() }}</td>
                <td>{{ block.getDirty() }}</td>
                <td>{{ block.getData() }}</td>
              </tr>
            </tbody>
          </td>
        </tr>
      </tbody>
    </table> -->
</template>

<style>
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
</style>
