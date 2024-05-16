<script setup lang="ts">
import { CacheBlock, CacheL1 } from '@/domain/Cache'
import { MagnifyingGlassCircleIcon } from '@heroicons/vue/24/outline'

const props = defineProps<{
  cache: CacheL1
}>()

const showData = (block: CacheBlock) => {
  alert(block.getData()?.map((data) => data.toString(16)))
}
</script>
<template>
  <h1 class="text-xl font-bold">Cache</h1>

  <div id="cache">
    <table class="min-w-full border-separate border-spacing-0">
      <thead>
        <tr>
          <th
            scope="col"
            class="sticky top-0 z-10 border-b border-gray-300 bg-white bg-opacity-75 py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:pl-6 lg:pl-8"
          >
            Set
          </th>
          <th
            scope="col"
            class="sticky top-0 z-10 hidden border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
          >
            Pos
          </th>
          <th
            scope="col"
            class="sticky top-0 z-10 hidden border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
          >
            Valid
          </th>
          <th
            scope="col"
            class="sticky top-0 z-10 hidden border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
          >
            Dirty
          </th>
          <th
            scope="col"
            class="sticky top-0 z-10 hidden border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
          >
            Tag
          </th>
          <th
            scope="col"
            class="sticky top-0 z-10 hidden border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
          >
            Data
          </th>
          <th
            scope="col"
            class="sticky top-0 z-10 hidden border-b border-gray-300 bg-white bg-opacity-75 px-3 py-3.5 text-left text-sm font-semibold text-gray-900 backdrop-blur backdrop-filter sm:table-cell"
          >
            Access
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

            <td :class="['whitespace-nowrap hidden px-3 py-4 text-sm text-gray-500 sm:table-cell']">
              <button @click="showData(block)" class="inline-flex">
                <span><MagnifyingGlassCircleIcon class="h-5 w-5" /></span>
                View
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
</template>

<style scoped>
#cache {
  height: 320px;
  overflow-y: auto;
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
  background: #e0e0e061;
  border-top: 1px solid #bbb;
  text-align: left;
}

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
