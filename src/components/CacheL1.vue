<script setup lang="ts">
import { CacheL1 } from '@/domain/Cache'

const props = defineProps<{
  cache: CacheL1
}>()
</script>
<template>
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
            Set {{ set.getIndex() }}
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
          <td class="data" :style="{ backgroundColor: `#${block.getData()?.[1]}` }">
            {{ block.getData()?.[0] || '----' }}
          </td>
          <td v-if="block">
            <span v-for="(blockAccess, index) in block.getAccesses()" :key="index">
              {{ blockAccess + 1 }},
            </span>
          </td>
        </tr>
      </template>
    </tbody>
  </table>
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
