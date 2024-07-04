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
