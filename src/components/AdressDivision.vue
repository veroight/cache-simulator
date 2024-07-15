<script setup lang="ts">
import { ref, watch } from 'vue'
import OrganizationChart from 'primevue/organizationchart'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps<{
  addressSize: number | undefined
  blockBits: number | undefined
  offsetBits: number | undefined
  tagBits: number | undefined
  indexBits: number | undefined
}>()

const data = ref()

watch(
  () => props,
  (newValue, oldValue) => {
    // Lógica para executar quando someProp muda
    data.value = {
      label: `${props.addressSize} bits ${t('instructions.header_address').toLowerCase()}`,
      children: [
        {
          label: `${props.blockBits} bits ${t('ram.header_block').toLowerCase()}`,
          children: [
            {
              label: `${props.tagBits} bits tag`
            },
            {
              label: `${props.indexBits} bit index`
            }
          ]
        },
        {
          label: `${props.offsetBits} bits offset`
        }
      ]
    }
  },
  { immediate: true, deep: true } // Imediatamente invoca o watcher na inicialização
)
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
