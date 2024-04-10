<script setup lang="ts">
import { Statistic } from '@/domain/Statistic'

const props = defineProps<{
  statistic: Statistic
}>()
</script>

<template>
  <div>
    <h2>Statistics</h2>
    <table>
      <thead>
        <tr>
          <th>Cache Hits</th>
          <th>Cache Misses</th>
          <th>Hit Rate</th>
          <th>Miss Rate</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{{ props.statistic.getHits() }}</td>
          <td>{{ props.statistic.getMisses() }}</td>
          <td>{{ (props.statistic.getHitRate() * 100).toFixed(2) }}%</td>
          <td>{{ (props.statistic.getMissRate() * 100).toFixed(2) }}%</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
