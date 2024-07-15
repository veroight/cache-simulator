<script setup lang="ts">
import { Statistics } from '@/domain/Statistics'

const props = defineProps<{
  statistics: Statistics
}>()
</script>

<template>
  <div class="stats">
    <h2 class="text-xl font-bold">{{ $t('statistics.title') }}</h2>
    <table>
      <thead>
        <tr>
          <th>{{ $t('statistics.header_hit') }}</th>
          <th>{{ $t('statistics.header_miss') }}</th>
          <th>{{ $t('statistics.header_hit_rate') }}</th>
          <th>{{ $t('statistics.header_miss_rate') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{{ props.statistics.getHits() }}</td>
          <td>{{ props.statistics.getMisses() }}</td>
          <td>
            {{
              isNaN(props.statistics.getHitRate())
                ? '-'
                : (props.statistics.getHitRate() * 100).toFixed(2) + '%'
            }}
          </td>
          <td>
            {{
              isNaN(props.statistics.getMissRate())
                ? '-'
                : (props.statistics.getMissRate() * 100).toFixed(2) + '%'
            }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.stats {
  padding-left: 20px;
}
table {
  border-collapse: separate;
  border-spacing: 0;
  min-width: 250px;
}

table tr th,
table tr td {
  border-right: 1px solid #bbb;
  border-bottom: 1px solid #bbb;
  padding: 5px;
}
</style>
