<script setup lang="ts">
import { MemoryBlock } from '@/domain/MainMemory'
import { MagnifyingGlassCircleIcon } from '@heroicons/vue/24/outline'
import { ref, computed, watch } from 'vue'
import VirtualScroller from 'primevue/virtualscroller'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

const dataTableRef = ref(null)

const props = defineProps<{
  blocks: MemoryBlock[]
  nBitsOffset: number
  addressWidth: number
}>()

const showData = (block: MemoryBlock) => {
  // alert(block.getData()?.map((data) => data.toString(16)))

  // dividir o bloco em 8 partes iguaus
  const data = block.getData()
  const dataLength = data?.length ?? 0
  const dataParts = dataLength / 8
  const dataPartsArray = Array.from({ length: dataParts }, (_, i) => {
    return data?.slice(i * 8, (i + 1) * 8)
  })

  console.log(dataPartsArray)
  // mudar de linha a cada 8 elementos no alerta
  alert(
    dataPartsArray
      .map((dataPart) => dataPart?.map((data) => data.toString(16)).join(','))
      .join('\n')
  )
}

const blockAddress = (block: MemoryBlock) => {
  return block
    .getAddress()
    ?.getBlockAddress()
    .toString(2)
    .padStart(props.addressWidth - props.nBitsOffset, '0')
}

const indexOfLastAccess = computed(() => {
  let lastAccessIndex = -1
  let highestAccess = -1

  props.blocks.forEach((block, index) => {
    const accesses = block.getAccesses()
    if (accesses.length > 0) {
      const lastAccess = accesses[accesses.length - 1] // último acesso no bloco atual
      if (lastAccess > highestAccess) {
        highestAccess = lastAccess
        lastAccessIndex = index
      }
    }
  })
  return lastAccessIndex
})

watch(indexOfLastAccess, (newIndex, oldIndex) => {
  console.log('aqui')
  if (newIndex !== -1 && newIndex !== oldIndex) {
    scrollToIndex(newIndex)
  }
})

const scrollToIndex = (index: number) => {
  if (dataTableRef.value) {
    // @ts-ignore i
    const dataTableBody = dataTableRef.value.getVirtualScrollerRef()
    if (dataTableBody) {
      dataTableBody.scrollToIndex(index) // Cálculo baseado na altura do item
    }
  }
}

// setInterval(() => scrollToIndex(200), 1000)
</script>

<template>
  <!-- tabela de blocos -->
  <!-- <h1 class="text-xl font-bold">Memory</h1>

  <div id="memory">
    <table class="min-w-full border-separate border-spacing-0">
      <thead>
        <tr>
          <th
            scope="col"
            class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:pl-6 lg:pl-8"
          >
            Block
          </th>
          <th
            scope="col"
            class="sticky top-0 z-10 hidden border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
          >
            Data
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(block, index) in props.blocks" :key="index">
          <td
            :class="[
              'whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8'
            ]"
          >
            {{
              block
                .getAddress()
                ?.getBlockAddress()
                .toString(2)
                .padStart(props.addressWidth - props.nBitsOffset, '0')
            }}
          </td>
          <td :class="['whitespace-nowrap hidden px-3 py-4 text-sm text-gray-500 sm:table-cell']">
            <button @click="showData(block)" class="inline-flex">
              <span><MagnifyingGlassCircleIcon class="h-5 w-5" /></span>
              View
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  -->
  <div class="h-[90%]">
    <h1 class="text-xl font-bold h-[10%]">{{ $t('ram.title') }}</h1>

    <div id="memory">
      <DataTable
        ref="dataTableRef"
        scrollable
        :value="props.blocks"
        showGridlines
        scrollHeight="flex"
        resizableColumns
        columnResizeMode="fit"
        :virtualScrollerOptions="{ itemSize: 46 }"
      >
        <Column field="id" :header="$t('ram.header_block')" :style="{ width: '50%' }">
          <template #body="slotProps">
            <span>{{ blockAddress(slotProps.data) }}</span>
          </template>
        </Column>
        <Column :header="$t('ram.header_data')" :style="{ width: '50%' }">
          <template #body="slotProps">
            <button @click="showData(slotProps.data)" class="inline-flex text-green-600">
              <span><MagnifyingGlassCircleIcon class="h-5 w-5 text-green-600" /></span>
              {{ $t('global.btn_view') }}
            </button>
          </template>
        </Column>
        <Column :header="$t('cache.header_access')">
          <template #body="{ data }">
            <span v-for="(blockAccess, index) in data.getAccesses()" :key="index">
              {{ blockAccess + 1 }},
            </span>
          </template>
        </Column>
      </DataTable>
    </div>
  </div>
</template>

<style scoped>
#memory {
  /* margin-left: 50px; */
  height: 90%;
}

table tr th,
table tr td {
  border-right: 1px solid #bbb;
  border-bottom: 1px solid #bbb;
  padding: 1px;
}
table tr th:first-child,
table tr td:first-child {
  border-left: 1px solid #bbb;
}
table tr th {
  background: #e0e0e061;
  border-top: 1px solid #bbb;
  text-align: left;
}

/* Estilizando a barra de rolagem para todos os elementos e para o viewport */
table::-webkit-scrollbar {
  width: 12px; /* largura da barra de rolagem vertical */
  height: 12px; /* altura da barra de rolagem horizontal */
}

table::-webkit-scrollbar-track {
  background-color: #f1f1f1; /* cor de fundo da trilha da barra de rolagem */
}

table::-webkit-scrollbar-thumb {
  background-color: #888; /* cor da barra de rolagem */
}

table::-webkit-scrollbar-thumb:hover {
  background-color: #555; /* cor da barra de rolagem ao passar o mouse */
}
</style>
