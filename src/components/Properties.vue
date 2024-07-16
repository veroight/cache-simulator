<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'
import { ref, onMounted, watch } from 'vue'
import InputNumber from 'primevue/inputnumber'
import Dropdown from 'primevue/dropdown'
import Button from 'primevue/button'
import { useI18n } from 'vue-i18n'
import InputGroup from 'primevue/inputgroup'

const { t } = useI18n()

const blockSizeOptions = [
  { value: 1, text: '1 bytes' },
  { value: 2, text: '2 bytes' },
  { value: 4, text: '4 bytes' },
  { value: 8, text: '8 bytes' },
  { value: 16, text: '16 bytes' },
  { value: 32, text: '32 bytes' },
  { value: 64, text: '64 bytes' }
]

const blockNumberOptions = [
  { value: 1, text: '1 block' },
  { value: 2, text: '2 blocks' },
  { value: 4, text: '4 blocks' },
  { value: 8, text: '8 blocks' },
  { value: 16, text: '16 blocks' },
  { value: 32, text: '32 blocks' },
  { value: 64, text: '64 blocks' },
  { value: 128, text: '128 blocks' },
  { value: 256, text: '256 blocks' },
  { value: 512, text: '512 blocks' },
  { value: 1024, text: '1024 blocks' },
  { value: 2048, text: '2048 blocks' }
]

const writeHitOptions = ref([
  { text: t('property.write_back'), value: 'WriteBack' },
  { text: t('property.write_through'), value: 'WriteThrough' }
])

const writeMissOptions = ref([
  { text: t('property.write_allocate'), value: 'WriteAllocate' },
  { text: t('property.write_no_allocate'), value: 'WriteNoAllocate' }
])

const addressSize = ref(10)
const blockSize = ref(blockSizeOptions[3])
const blockNumber = ref(blockNumberOptions[3])
const associativity = ref(2)
const replacement = ref('LRU')
const writeHit = ref('WriteBack')
const writeMiss = ref('WriteAllocate')

const props = defineProps<{
  fileProperties: PropertiesDTO
}>()

watch(
  () => props.fileProperties,
  (value: PropertiesDTO) => {
    if (value) {
      addressSize.value = value.getAddressSize()
      blockSize.value = blockSizeOptions.find((option) => option.value === value.getBlockSize())!
      blockNumber.value = blockNumberOptions.find(
        (option) => option.value === value.getBlockNumber()
      )!
      associativity.value = value.getAssociativity()
      replacement.value = value.getReplacementPolicy()
      writeHit.value = value.getWriteHitPolicy()
      writeMiss.value = value.getWriteMissPolicy()
    }
  }
)

const emit = defineEmits(['properties'])

console.log('props', props.fileProperties)

// function downloadObjectAsJson() {
//   const properties = new PropertiesDTO(
//     addressSize.value,
//     blockSize.value.value,
//     blockNumber.value.value,
//     associativity.value,
//     replacement.value,
//     writeHit.value,
//     writeMiss.value
//   )

//   const exportObj = { properties: { ...properties } }

//   const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportObj))
//   const downloadAnchorNode = document.createElement('a')
//   downloadAnchorNode.setAttribute('href', dataStr)
//   downloadAnchorNode.setAttribute('download', 'properties' + '.json')
//   document.body.appendChild(downloadAnchorNode) // required for firefox
//   downloadAnchorNode.click()
//   downloadAnchorNode.remove()
// }

//todo usar enum para associativity

const update = () => {
  //validate

  if (addressSize.value < 1 || addressSize.value > 20) return alert('invalid address (1-20)')

  const properties = new PropertiesDTO(
    addressSize.value,
    blockSize.value.value,
    blockNumber.value.value,
    associativity.value,
    replacement.value,
    writeHit.value,
    writeMiss.value
  )
  console.log('update')

  // validate properties
  //calculate tag, index, offset
  //todo , validate properties in dto

  const nBitsOffset = Math.log2(blockSize.value.value)
  const nSets = blockNumber.value.value / associativity.value
  const nBitsIndex = Math.log2(nSets)
  const nBitsTag = addressSize.value - nBitsOffset - nBitsIndex

  console.log('nBitsTag', nBitsTag)
  console.log('nBitsIndex', nBitsIndex)
  console.log('nBitsOffset', nBitsOffset)

  if (nBitsTag < 0) {
    alert('Invalid properties')
    return
  }

  if (blockNumber.value.value % associativity.value !== 0) {
    alert('Invalid properties')
    return
  }

  emit('properties', properties)
}
</script>
<template>
  <!-- <div class="flex justify-end">
    <Button @click="downloadObjectAsJson" class="mr-10 mt-2">
      <ArrowDownTrayIcon class="mr-1.5 h-5 w-5" aria-hidden="true" />
      {{ t('global.btn_export') }}
    </Button>
  </div> -->

  <div class="flex justify-center">
    <div class="props flex flex-col justify-center">
      <div class="flex gap-5 flex-col md:flex-row">
        <div>
          <div class="flex flex-col gap-2">
            <label for="address_size" class="font-bold">{{ $t('property.address_width') }}:</label>
            <InputNumber v-model="addressSize" inputId="integeronly" />
          </div>
        </div>
        <div>
          <div class="flex flex-col gap-2">
            <label class="font-bold" for="block_size">{{ $t('property.block_size') }}:</label>
            <Dropdown v-model="blockSize" :options="blockSizeOptions" optionLabel="text" />
          </div>
        </div>

        <div>
          <div class="flex flex-col gap-2">
            <label class="font-bold" for="num_blocks">{{ $t('property.num_blocks') }}:</label>
            <Dropdown v-model="blockNumber" :options="blockNumberOptions" optionLabel="text" />
          </div>
        </div>
      </div>

      <!-- <div class="flex flex-col gap-2">
        <label for="address_size">{{ $t('property.address_width') }}:</label>
        <InputNumber v-model="addressSize" inputId="integeronly" :min="1" :max="20" />
      </div>

      <div class="flex flex-col gap-2">
        <label for="block_size">{{ $t('property.block_size') }}:</label>
        <Dropdown v-model="blockSize" :options="blockSizeOptions" optionLabel="text" />
      </div>

      <div class="flex flex-col gap-2">
        <label for="num_blocks">{{ $t('property.num_blocks') }}:</label>
        <Dropdown v-model="blockNumber" :options="blockNumberOptions" optionLabel="text" />
      </div> -->

      <div class="flex gap-2 mt-2 flex-col">
        <label class="font-bold" for="associativity">{{ $t('property.associativity') }}:</label>
        <div class="">
          <input type="radio" id="one" name="associativity" value="1" v-model="associativity" />
          <label for="one" class="m-2">1</label>
          <input type="radio" id="two" name="associativity" value="2" v-model="associativity" />
          <label for="two" class="m-2">2</label>
          <input type="radio" id="four" name="associativity" value="4" v-model="associativity" />
          <label for="four" class="m-2">4</label>
          <input type="radio" id="eight" name="associativity" value="8" v-model="associativity" />
          <label for="eight" class="m-2">8-way</label>
        </div>
      </div>

      <div class="flex gap-5 mt-2 flex-col md:flex-row">
        <div>
          <div class="flex flex-col gap-2">
            <label class="font-bold" for="replacement_policy"
              >{{ $t('property.replacement_policy') }}:</label
            >
            <Dropdown v-model="replacement" :options="['LRU', 'FIFO', 'Random']" />
          </div>
        </div>

        <div>
          <div class="flex flex-col gap-2">
            <label class="font-bold" for="write_hit">{{ $t('property.write_hit') }}:</label>
            <Dropdown
              v-model="writeHit"
              :options="writeHitOptions"
              optionLabel="text"
              optionValue="value"
            />
          </div>
        </div>

        <div>
          <div class="flex flex-col gap-2">
            <label class="font-bold" for="write_miss">{{ $t('property.write_miss') }}:</label>
            <Dropdown
              v-model="writeMiss"
              :options="writeMissOptions"
              optionLabel="text"
              optionValue="value"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="flex justify-end mb-5 mr-10">
    <Button @click="update()" :label="t('global.btn_confirm')" class="mt-10" icon="pi pi-check" />
  </div>
</template>
<style scoped>
.props {
  margin-bottom: 20px;
}
</style>
