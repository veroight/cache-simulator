<script setup lang="ts">
import { ref } from 'vue'
import OrganizationChart from 'primevue/organizationchart'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const data = ref({
  label: `6 bits ${t('instructions.header_address').toLowerCase()}`,
  children: [
    {
      label: `3 bits ${t('ram.header_block').toLowerCase()}`,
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
