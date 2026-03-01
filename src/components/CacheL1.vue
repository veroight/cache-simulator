<script setup lang="ts">
import { CacheBlock, CacheL1 } from '@/domain/Cache'
import { MagnifyingGlassCircleIcon } from '@heroicons/vue/24/outline'
import { computed, watch } from 'vue'

const props = defineProps<{
  cache: CacheL1
}>()

const showData = (block: CacheBlock) => {
  // alert(block.getData()?.map((data) => data.toString(16)))

  // dividir o bloco em 8 partes iguaus
  const data = block.getData()
  const dataLength = data?.length ?? 0
  const dataParts = Math.ceil(dataLength / 8)
  const dataPartsArray = Array.from({ length: dataParts }, (_, i) => {
    return data?.slice(i * 8, (i + 1) * 8)
  })

  console.log(dataPartsArray)
  // mudar de linha a cada 8 elementos no alerta
  alert(
    dataPartsArray
      .map((dataPart) => dataPart?.map((data) => data.toString(16)).join(', '))
      .join('\n')
  )
}

// Função para fazer scroll para o bloco
const scrollToLastAccess = () => {
  const container = document.getElementById('cache')
  const alturaLinha = 39.5 // Altura de cada linha em pixels, ajuste conforme necessário
  if (container && indexOfLastAccess.value !== -1) {
    container.scrollTop = indexOfLastAccess.value * alturaLinha
  }
}
// Calcular o índice da linha com o último acesso
const indexOfLastAccess = computed(() => {
  let lastAccessIndex = -1
  let maxAccessTime = -1
  let currentRow = 0

  props.cache.getSets().forEach((set, setIndex) => {
    set.getBlocks().forEach((block, blockIndex) => {
      const accesses = block.getAccesses()
      if (accesses.length > 0) {
        const lastAccess = accesses[accesses.length - 1] // assumindo que o último número é o mais recente
        if (lastAccess > maxAccessTime) {
          maxAccessTime = lastAccess
          lastAccessIndex = currentRow
        }
      }
      currentRow++ // Incrementa a cada bloco, independentemente do conjunto
    })
  })

  return lastAccessIndex
})

watch(indexOfLastAccess, (newValue, oldValue) => {
  if (newValue !== oldValue) {
    scrollToLastAccess()
  }
})
</script>
<template>
  <div class="h-[90%]">
    <h1 class="text-xl font-bold h-[10%]">{{ $t('cache.title') }}</h1>

    <div id="cache">
      <table class="min-w-full border-spacing-0">
        <thead>
          <tr>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:pl-6 lg:pl-8"
            >
              {{ $t('cache.header_set') }}
            </th>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
            >
              {{ $t('cache.header_pos') }}
            </th>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
            >
              {{ $t('cache.header_valid') }}
            </th>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
              v-if="!(props.cache.getWriteHitPolicy().type === 'WriteThrough')"
            >
              {{ $t('cache.header_dirty') }}
            </th>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
            >
              {{ $t('cache.header_tag') }}
            </th>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
            >
              {{ $t('cache.header_data') }}
            </th>
            <th
              scope="col"
              class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
            >
              {{ $t('cache.header_access') }}
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-for="set in props.cache.getSets()" :key="set.getIndex()">
            <tr v-for="(block, index) in set.getBlocks()" :key="index">
              <td
                :class="[
                  'whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8'
                ]"
                :rowspan="props.cache.getAssociativity()"
                v-if="index % props.cache.getAssociativity() == 0"
              >
                {{
                  set.getIndex().toString(2).padStart(Math.log2(props.cache.getSets().length), '0')
                }}
              </td>
              <td
                :class="[
                  'whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8'
                ]"
              >
                {{ index % props.cache.getAssociativity() }}
              </td>

              <td
                :class="[
                  'whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8'
                ]"
              >
                {{ block.getValid() ? '1' : '0' }}
              </td>
              <td
                v-if="!(props.cache.getWriteHitPolicy().type === 'WriteThrough')"
                :class="[
                  'whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8'
                ]"
              >
                {{ block.getDirty() ? '1' : '0' }}
              </td>
              <td
                :class="[
                  'whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8'
                ]"
              >
                {{
                  block
                    .getTag()
                    ?.toString(2)
                    .padStart(block.getAddress()?.getNBitsTag() ?? 0, '0') ?? '----'
                }}
              </td>

              <td :class="['whitespace-nowrap  px-3 py-4 text-sm text-gray-500 sm:table-cell']">
                <button @click="showData(block)" class="inline-flex">
                  <span><MagnifyingGlassCircleIcon class="h-5 w-5 text-green-600" /></span>
                  <span class="text-green-600">{{ $t('global.btn_view') }}</span>
                </button>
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
    </div>
  </div>
</template>

<style scoped>
#cache {
  height: 90%;
  overflow-y: scroll;
  overflow-x: scroll;
}

table tr th,
table tr td {
  border-right: 1px solid #bbb;
  border-bottom: 1px solid #bbb;
  padding: 9px;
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
</style>
