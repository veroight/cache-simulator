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

const { t } = useI18n()

const emit = defineEmits(['operations'])

const memAccesses = ref()
const editingRows = ref([])
const operationTypes = ref([
  { label: t('operation.WRITE'), value: Operation.WRITE },
  { label: t('operation.READ'), value: Operation.READ }
])

const onRowEditSave = (event: any) => {
  let { newData, index } = event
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

const handleOperations = () => {
  if (memAccesses.value.length === 0) return

  const operations: any[] = []

  memAccesses.value.forEach((access: any) => {
    if (!access.address) {
      alert(t('error.empty_address'))
      return
    }
    operations.push({
      address: access.address,
      operation: access.operation
    })
  })

  emit('operations', operations)
}

memAccesses.value = [
  {
    id: 1,
    address: '',
    operation: 'READ'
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
      <Column field="id" :header="$t('mem_access.header_num')" style="width: 15%"></Column>
      <Column field="address" :header="$t('mem_access.header_address')" style="width: 55%">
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
              <Tag :value="slotProps.option.value" />
            </template>
          </Dropdown>
        </template>
        <template #body="slotProps">
          <Tag :value="slotProps.data.operation" />
        </template>
      </Column>
      <Column
        :rowEditor="true"
        style="width: 5%; min-width: 8rem"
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
    <Button label="submit" icon="pi pi-check" @click="handleOperations()" />
  </div>
</template>
