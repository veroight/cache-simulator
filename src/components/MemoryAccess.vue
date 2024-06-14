<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import InputText from 'primevue/inputtext'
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
        address: operation.address.toString(2),
        operation: operation.operation,
        isDma: operation.isDma,
        byte: operation.byteToWrite ? operation.byteToWrite.toString(2) : undefined
      })
    })
  }
)

const editingRows = ref([])
const operationTypes = ref([
  { label: t('operation.WRITE'), value: Operation.WRITE, severity: 'success' },
  { label: t('operation.READ'), value: Operation.READ, severity: 'info' }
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
        operation.byte ? parseInt(operation.byte, 2) : undefined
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

  for (let operation of memAccesses.value) {
    if (!operation.address || !operation.operation) {
      validationErrors.push('error.operations.invalid_operation')
      break
    }

    if (props.properties.getAddressSize() < operation.address.length) {
      validationErrors.push('error.operations.invalid_address')
      break
    }

    // check if address is a valid hexadecimal number
    if (!/^[0-9A-Fa-f]+$/.test(operation.address)) {
      validationErrors.push('error.operations.invalid_address')
      break
    }

    const address = parseInt(operation.address, 2)
    const byte = operation.byte ? parseInt(operation.byte, 2) : undefined
    const isDma = operation.isDma
    operations.addOperation(address, operation.operation, isDma, byte)
  }

  if (validationErrors.length > 0) {
    console.log('validationErrors', validationErrors)
    alert(t(validationErrors[0]))
    return
  }

  emit('operations', operations)
}

const handleDialog = () => {
  downloadObjectAsJson()
  showDialog.value = false
}
</script>

<template>
  <Dialog v-model:visible="showDialog" header="Edit Profile" :style="{ width: '25rem' }">
    <span class="text-surface-600 dark:text-surface-0/70 block mb-5">Update your information.</span>
    <div class="flex items-center gap-3 mb-3">
      <label for="importInstructionsSwitch" class="font-semibold w-[6rem]">Instructions</label>
      <InputSwitch id="importInstructionsSwitch" v-model="exportInstructionsSwitch" />
    </div>

    <div class="flex items-center gap-3 mb-3">
      <label for="importPropertiesSwitch" class="font-semibold w-[6rem]">Properties</label>
      <InputSwitch id="importPropertiesSwitch" v-model="exportPropertiesSwitch" />
    </div>

    <div class="flex justify-end gap-2">
      <Button
        type="button"
        label="Cancel"
        severity="secondary"
        @click="showDialog = false"
      ></Button>
      <Button type="button" label="Save" @click="handleDialog"></Button>
    </div>
  </Dialog>

  <div class="flex justify-end">
    <Button @click="showDialog = true" class="mt-5">
      <ArrowDownTrayIcon class="mr-1.5 h-5 w-5" aria-hidden="true" />
      {{ t('global.btn_export') }}
    </Button>
  </div>
  <div class="mt-3">
    <h1 class="text-lg font-semibold text-center">{{ $t('mem_access.title') }}</h1>
  </div>
  <div class="card p-fluid content-center mt-3">
    <DataTable
      v-model:editingRows="editingRows"
      :value="memAccesses"
      editMode="row"
      dataKey="id"
      @row-edit-save="onRowEditSave"
      @rowReorder="onRowReorder"
      tableStyle="min-width: 50rem"
      scrollable
      scrollHeight="300px"
    >
      <Column rowReorder headerStyle="width: 3rem" :reorderableColumn="false" />
      <Column field="address" :header="$t('mem_access.header_address')" style="width: 70%">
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
            style="width: 100%"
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
          <InputText
            v-if="data.operation === Operation.WRITE"
            class="grid grid-flow-col justify-stretch"
            v-model="data[field]"
            style="width: 100%"
          />
        </template>
        <template #body="{ data, field }">
          <span v-if="data.operation === Operation.WRITE">{{ data[field] }}</span>
        </template>
      </Column>

      <!-- checkbox dma -->

      <Column field="isDma" headerStyle="width: 5%" :header="$t('mem_access.header_dma')">
        <template #editor="{ data, field }">
          <Checkbox v-model="data[field]" :binary="true"></Checkbox>
        </template>
        <template #body="{ data }">
          <Checkbox v-model="data.isDma" :binary="true" :disabled="true"></Checkbox>
        </template>
      </Column>

      <Column
        :rowEditor="true"
        style="width: 10%; min-width: 8rem"
        bodyStyle="text-align:center"
      ></Column>
      <!-- <Column style="width: 5%; min-width: 8rem" bodyStyle="text-align:center"
        ><Button type="button" icon="pi pi-trash" class="p-button-rounded p-button-danger"
      /></Column> -->
    </DataTable>
  </div>
  <div class="grid gap-4 content-center mt-4">
    <Button
      :label="$t('mem_access.btn_add_access')"
      icon="pi pi-check"
      @click="addNewMemoryAccess()"
    />
  </div>
  <div class="grid gap-4 content-center mt-2 mb-8">
    <Button label="submit" icon="pi pi-check" @click="handleSubmit()" />
  </div>
</template>
