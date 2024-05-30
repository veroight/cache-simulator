<script setup lang="ts">
import { ref } from 'vue'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import { useI18n } from 'vue-i18n'
import { Operation } from '@/domain/Instruction'
import { MemoryAccessDTO } from '@/domain/dtos/MemoryAccessDTO'
import type { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'

const { t } = useI18n()

const emit = defineEmits(['operations'])
const props = defineProps<{
  properties: PropertiesDTO
}>()

const memAccesses = ref()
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
    operation: Operation.READ
  })
}

const onRowReorder = (event: any) => {
  console.log('onRowReorder', event.value)
  memAccesses.value = event.value
}

const handleSubmit = () => {
  if (memAccesses.value == null || memAccesses.value.length === 0) return

  const operations = new MemoryAccessDTO()

  let validationErrors: string[] = []

  for (let operation of memAccesses.value) {
    if (!operation.address || !operation.operation) {
      validationErrors.push('error.operations.invalid_operation')
      break
    }

    if (props.properties.getAddressSize() != operation.address.length) {
      validationErrors.push('error.operations.invalid_address')
      break
    }

    // check if address is a valid hexadecimal number
    if (!/^[0-9A-Fa-f]+$/.test(operation.address)) {
      validationErrors.push('error.operations.invalid_address')
      break
    }

    if (operation.operation !== Operation.READ && operation.operation !== Operation.WRITE) {
      validationErrors.push('error.operations.invalid_operation')
      break
    }

    const address = parseInt(operation.address, 2)
    operations.addOperation(address, operation.operation)
  }

  if (validationErrors.length > 0) {
    console.log('validationErrors', validationErrors)
    alert(t(validationErrors[0]))
    return
  }

  emit('operations', operations)
}

memAccesses.value = [
  {
    id: 1,
    address: '',
    operation: Operation.READ
  }
]
</script>

<template>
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
