<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import InputText from 'primevue/inputtext'
import InputMask from 'primevue/inputmask'
import Dropdown from 'primevue/dropdown'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'

import Tag from 'primevue/tag'
import { useI18n } from 'vue-i18n'
import { Operation } from '@/domain/Instruction'
import { MemoryAccessDTO } from '@/domain/dtos/MemoryAccessDTO'
import { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'
import Dialog from 'primevue/dialog'
import InputSwitch from 'primevue/inputswitch'
import { ArrowDownTrayIcon } from '@heroicons/vue/24/outline'
import { SparklesIcon } from '@heroicons/vue/24/outline'
import ToggleButton from 'primevue/togglebutton'

const { t } = useI18n()

const showDialog = ref(false)
const exportInstructionsSwitch = ref(false)
const exportPropertiesSwitch = ref(false)

const emit = defineEmits(['operations'])
const props = defineProps<{
  properties: PropertiesDTO
  operations: MemoryAccessDTO
}>()

type MemoryAccess = {
  id: number
  address: string
  operation: Operation
  isDma: boolean
  byte?: string
}

// const memAccesses = ref<MemoryAccess[]>([
//   {
//     id: 1,
//     address: '',
//     operation: Operation.READ,
//     byte: '',
//     isDma: false
//   }
// ])

const memAccesses = ref<MemoryAccess[]>([
  // {
  //   id: 1,
  //   address: '',
  //   operation: Operation.READ,
  //   byte: '',
  //   isDma: false
  // }
])

//watch operations
watch(
  () => props.operations,
  (newOperations) => {
    //load operations from props
    memAccesses.value = []
    props.operations.getOperations().forEach((operation) => {
      console.log('operation', operation)
      memAccesses.value.push({
        id: memAccesses.value.length + 1,
        address: operation.address.toString(2).padStart(props.properties.getAddressSize(), '0'),
        operation: operation.operation,
        isDma: operation.isDma,
        byte: operation.byteToWrite !== undefined ? operation.byteToWrite.toString(16) : undefined
      })
    })
  }
)

const deleteAllAccesses = () => {
  // Confirmar exclusão
  const isDelete = confirm(t('global.delete_all_confirmation'))

  if (!isDelete) return

  memAccesses.value = []
}

const generateAccesses = (n: number) => {
  //mensagem de confirmação
  if (memAccesses.value.length > 0) {
    const isGenerate = confirm(t('mem_access.generate_confirmation'))
    if (!isGenerate) return
  }

  const accesses: MemoryAccess[] = []
  const writtenAddresses: string[] = [] // Armazenar endereços de escrita
  let readCount = Math.floor(n * 0.45)
  let writeCount = Math.floor(n * 0.25)
  let dmaCount = Math.floor(n * 0.3)

  readCount = Math.max(readCount, 1)
  writeCount = Math.max(writeCount, 1)
  dmaCount = Math.max(dmaCount, 1)

  while (readCount + writeCount + dmaCount > n) {
    if (dmaCount > 1) dmaCount--
    else if (writeCount > 1) writeCount--
    else readCount--
  }

  const dmaReadCount = Math.floor(dmaCount / 2)
  const dmaWriteCount = dmaCount - dmaReadCount

  for (let i = 0; i < writeCount; i++) {
    const address = Math.floor(Math.random() * 2 ** props.properties.getAddressSize()).toString(2)
    accesses.push({
      id: accesses.length + 1,
      address,
      operation: Operation.WRITE,
      isDma: false,
      byte: Math.floor(Math.random() * 256).toString(16)
    })
    writtenAddresses.push(address) // Armazenando endereço utilizado
  }

  for (let i = 0; i < readCount; i++) {
    let address
    // Decidindo aleatoriamente se reutiliza um endereço de escrita
    if (writtenAddresses.length > 0 && Math.random() < 0.5) {
      address = writtenAddresses[Math.floor(Math.random() * writtenAddresses.length)]
    } else {
      address = Math.floor(Math.random() * 2 ** props.properties.getAddressSize()).toString(2)
    }
    accesses.push({
      id: accesses.length + 1,
      address,
      operation: Operation.READ,
      isDma: false
    })
  }

  for (let i = 0; i < dmaReadCount; i++) {
    accesses.push({
      id: accesses.length + 1,
      address: Math.floor(Math.random() * 2 ** props.properties.getAddressSize()).toString(2),
      operation: Operation.READ,
      isDma: true
    })
  }

  for (let i = 0; i < dmaWriteCount; i++) {
    const address = Math.floor(Math.random() * 2 ** props.properties.getAddressSize()).toString(2)
    accesses.push({
      id: accesses.length + 1,
      address,
      operation: Operation.WRITE,
      isDma: true,
      byte: Math.floor(Math.random() * 256).toString(16)
    })
    writtenAddresses.push(address) // Armazenando também endereços de DMA escrita
  }

  for (let i = accesses.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[accesses[i], accesses[j]] = [accesses[j], accesses[i]]
  }

  memAccesses.value = accesses
}

const editingRows = ref([])
const operationTypes = ref([
  { label: t('operation.WRITE'), value: Operation.WRITE, severity: 'success' },
  { label: t('operation.READ'), value: Operation.READ, severity: 'info' }
])

const dmaTypes = ref([
  { label: t('global.yes'), value: true, severity: 'success' },
  { label: t('global.no'), value: false, severity: 'info' }
])

const onRowEditSave = (event: any) => {
  let { newData, index } = event
  console.log('onRowEditSave', newData, index)
  memAccesses.value[index] = newData
}

const addNewMemoryAccess = () => {
  memAccesses.value.push({
    id: memAccesses.value.length + 1,
    address: '',
    operation: Operation.READ,
    isDma: false
  })
}

const onRowReorder = (event: any) => {
  console.log('onRowReorder', event.value)
  memAccesses.value = event.value
}

const handleRowDelete = (data: any) => {
  if (data == null || data.id == null) return
  const isDelete = confirm(t('global.delete_confirmation'))

  if (!isDelete) return
  memAccesses.value = memAccesses.value.filter((item) => item.id !== data.id)
}

const updateByteVisibility = (data: MemoryAccess) => {
  // Pode ser necessário ajustar a lógica aqui dependendo de como você deseja tratar as mudanças
  if (data.operation === Operation.WRITE && data.byte === undefined) {
    data.byte = '' // Inicia com vazio
  }
}

function downloadObjectAsJson() {
  const instructions = new MemoryAccessDTO()

  if (exportInstructionsSwitch.value) {
    memAccesses.value.forEach((operation) => {
      instructions.addOperation(
        parseInt(operation.address, 2),
        operation.operation,
        operation.isDma,
        operation.byte ? parseInt(operation.byte, 16) : undefined
      )
    })
  }

  let properties = null

  if (exportPropertiesSwitch.value) {
    properties = new PropertiesDTO(
      props.properties.getAddressSize(),
      props.properties.getBlockSize(),
      props.properties.getBlockNumber(),
      props.properties.getAssociativity(),
      props.properties.getReplacementPolicy(),
      props.properties.getWriteHitPolicy(),
      props.properties.getWriteMissPolicy()
    )
  }

  let exportObj = null
  if (properties) {
    exportObj = { properties: { ...properties }, instructions: { ...instructions } }
  } else {
    exportObj = { instructions: { ...instructions } }
  }

  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportObj))
  const downloadAnchorNode = document.createElement('a')
  downloadAnchorNode.setAttribute('href', dataStr)
  downloadAnchorNode.setAttribute('download', 'configs' + '.json')
  document.body.appendChild(downloadAnchorNode) // required for firefox
  downloadAnchorNode.click()
  downloadAnchorNode.remove()
}

const handleSubmit = () => {
  console.log('handleSubmit', memAccesses.value)
  if (memAccesses.value == null || memAccesses.value.length === 0) return

  const operations = new MemoryAccessDTO()

  let validationErrors: string[] = []

  console.log('MemoryAccess - operations [BEFORE]:', memAccesses.value)

  for (let operation of memAccesses.value) {
    if (!operation.address || !operation.operation) {
      validationErrors.push('error.operations.invalid_operation')
      break
    }

    if (props.properties.getAddressSize() < operation.address.length) {
      validationErrors.push('error.operations.invalid_address_size')
      break
    }

    // check if address is only composed by 0's and 1's
    if (!/^[01]+$/.test(operation.address)) {
      validationErrors.push('error.operations.invalid_address')
      break
    }

    if (operation.operation === Operation.WRITE && operation.byte == null) {
      validationErrors.push('error.operations.invalid_byte')
      break
    }

    // check if byte is a valid hexadecimal number
    if (
      operation.operation === Operation.WRITE &&
      operation.byte != null &&
      !/^[0-9A-Fa-f]+$/.test(operation.byte)
    ) {
      validationErrors.push('error.operations.invalid_byte_value')
      break
    }

    const address = parseInt(operation.address, 2)
    const byte = operation.byte ? parseInt(operation.byte, 16) : undefined
    const isDma = operation.isDma
    operations.addOperation(address, operation.operation, isDma, byte)
  }

  if (validationErrors.length > 0) {
    console.log('validationErrors', validationErrors)
    alert(t(validationErrors[0]))
    return
  }

  console.log('MemoryAccess - operations [AFTER]:', operations)

  emit('operations', operations)
}

const handleDialog = () => {
  downloadObjectAsJson()
  showDialog.value = false
}
</script>

<template>
  <Dialog
    v-model:visible="showDialog"
    :header="$t('global.btn_export')"
    :style="{ width: '25rem' }"
  >
    <div class="flex items-center gap-3 mb-3">
      <label for="importInstructionsSwitch" class="font-semibold w-[6rem]">{{
        t('configs.accesses')
      }}</label>
      <InputSwitch id="importInstructionsSwitch" v-model="exportInstructionsSwitch" />
    </div>

    <div class="flex items-center gap-3 mb-3">
      <label for="importPropertiesSwitch" class="font-semibold w-[6rem]">
        {{ t('configs.parameters') }}</label
      >
      <InputSwitch id="importPropertiesSwitch" v-model="exportPropertiesSwitch" />
    </div>

    <div class="flex justify-end gap-2">
      <Button
        type="button"
        label="Cancel"
        severity="secondary"
        @click="showDialog = false"
      ></Button>
      <Button type="button" :label="t('global.btn_export')" @click="handleDialog"></Button>
    </div>
  </Dialog>

  <div class="flex justify-end gap-3 mb-5">
    <slot name="import"></slot>

    <Button @click="showDialog = true" class="font-medium !py-[0.3rem] !px-4">
      <ArrowDownTrayIcon class="mr-1.5 h-5 w-5" aria-hidden="true" />
      {{ t('global.btn_export') }}
    </Button>

    <!-- botao para gerar acessos aleatorios -->
    <Button @click="() => generateAccesses(8)" class="font-medium !py-[0.3rem] !px-4">
      <SparklesIcon class="mr-1.5 h-5 w-5" aria-hidden="true" />
      {{ t('mem_access.btn_generate') }}
    </Button>
  </div>
  <!-- <div class="mt-3">
    <h1 class="text-lg font-semibold text-center">{{ $t('mem_access.title') }}</h1>
  </div> -->
  <div class="card p-fluid content-center mt-3">
    <DataTable
      v-model:editingRows="editingRows"
      :value="memAccesses"
      editMode="cell"
      dataKey="id"
      @cell-edit-complete="onRowEditSave"
      @rowReorder="onRowReorder"
      tableStyle="min-width: 50rem"
      scrollable
      scrollHeight="300px"
    >
      <template #header>
        <div class="flex flex-wrap items-center justify-between w-full">
          <span class="text-xl font-bold">{{ $t('mem_access.title') }}</span>
          <Button
            icon="pi pi-times"
            rounded
            severity="danger"
            raised
            class="justify-self-end"
            @click="deleteAllAccesses"
          />
        </div>
      </template>
      <Column rowReorder :reorderableColumn="false" headerStyle="width: 1rem" />
      <Column field="address" :header="$t('mem_access.header_address')" style="width: 20%">
        <template #editor="{ data, field }">
          <InputText
            class="grid grid-flow-col justify-stretch"
            v-model="data[field]"
            style="width: 100%"
          />
        </template>
      </Column>
      <Column field="operation" :header="$t('mem_access.header_operation')" style="width: 20%">
        <template #editor="{ data, field }">
          <Dropdown
            v-model="data[field]"
            :options="operationTypes"
            optionLabel="label"
            optionValue="value"
            @update:modelValue="() => updateByteVisibility(data)"
          >
            <template #option="slotProps">
              <Tag :severity="slotProps.option.severity" :value="slotProps.option.label" />
            </template>
          </Dropdown>
        </template>
        <template #body="slotProps">
          <Tag
            v-if="slotProps.data.operation === Operation.WRITE"
            class="text-lg"
            severity="success"
            :value="t('operation.' + slotProps.data.operation)"
          />
          <Tag
            v-else
            class="text-lg"
            severity="info"
            :value="t('operation.' + slotProps.data.operation)"
          />
        </template>
      </Column>

      <!-- Coluna Byte visível apenas se a operação for WRITE -->
      <Column field="byte" :header="$t('mem_access.header_byte')" style="width: 20%">
        <template #editor="{ data, field }">
          <InputMask
            v-if="data.operation === Operation.WRITE"
            class="grid grid-flow-col justify-stretch"
            v-model="data[field]"
            mask="**"
          />
        </template>
        <template #body="{ data, field }">
          <span v-if="data.operation === Operation.WRITE">0x{{ data[field] }}</span>
        </template>
      </Column>

      <!-- checkbox dma -->

      <Column field="isDma" :header="$t('mem_access.header_dma')" style="width: 20%">
        <template #editor="{ data, field }">
          <div>
            <!-- <ToggleButton
              :onLabel="t('global.yes')"
              :offLabel="t('global.no')"
              v-model="data[field]"
            /> -->

            <Dropdown
              v-model="data[field]"
              :options="dmaTypes"
              optionLabel="label"
              optionValue="value"
            >
              <template #option="slotProps">
                <Tag :severity="slotProps.option.severity" :value="slotProps.option.label" />
              </template>
            </Dropdown>
          </div>
        </template>
        <template #body="{ data }">
          <div>
            <ToggleButton
              :onLabel="t('global.yes')"
              :offLabel="t('global.no')"
              v-model="data.isDma"
            />
          </div>
        </template>
      </Column>

      <Column
        field="deleteRow"
        headerStyle="text-align: center"
        bodyStyle="text-align: center; overflow: visible"
        style="width: 20%"
      >
        <template v-slot:body="slotProps">
          <Button
            icon="pi pi-times"
            severity="danger"
            text
            rounded
            @click="handleRowDelete(slotProps.data)"
          />
        </template>
      </Column>
    </DataTable>
  </div>

  <div class="gap-4 mt-4" style="display: flex; justify-content: center; align-items: center">
    <Button
      :label="$t('mem_access.btn_add_access')"
      icon="pi pi-plus"
      severity="info"
      @click="addNewMemoryAccess()"
    />
  </div>

  <div class="gap-4 mt-2 mb-8 w-full justify-between flex">
    <slot name="back"></slot>
    <Button :label="$t('global.btn_finish')" icon="pi pi-check" @click="handleSubmit()" />
  </div>
</template>
