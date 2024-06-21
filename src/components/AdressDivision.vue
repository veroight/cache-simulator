<script setup lang="ts">
import { ref } from 'vue'
import OrganizationChart from 'primevue/organizationchart'

const data = ref({
  label: '6 bits endereco',
  children: [
    {
      label: '3 bits bloco',
      children: [
        {
          label: '2 bits tag'
        },
        {
          label: '1 bit index'
        }
      ]
    },
    {
      label: '3 bits offset'
    }
  ]
})
</script>

<template>
  <div class="">
    <OrganizationChart :value="data as any">
      <template #default="slotProps">
        <span>{{ slotProps.node.label }}</span>
      </template>
    </OrganizationChart>
  </div>
</template>
