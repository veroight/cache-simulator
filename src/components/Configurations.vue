<script setup lang="ts">
import Stepper from 'primevue/stepper'
import StepperPanel from 'primevue/stepperpanel'
import Button from 'primevue/button'
import FileUpload from 'primevue/fileupload'
import Properties from './Properties.vue'
import MemoryAccess from './MemoryAccess.vue'
import AdressDivision from './AdressDivision.vue'
import { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'
import { MemoryAccessDTO } from '@/domain/dtos/MemoryAccessDTO'
import { ref } from 'vue'
import { PropertiesAndInstructionsFile } from '@/domain/JsonFile'
import { useI18n } from 'vue-i18n'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import InputSwitch from 'primevue/inputswitch'
import Toast from 'primevue/toast'
import { useToast } from 'primevue/usetoast'

const { t } = useI18n()
console.log('Configs')
const properties = ref(null as PropertiesDTO | null)
const operations = ref(null as MemoryAccessDTO | null)
const showDialog = ref(false)
const importFile = ref(null as PropertiesAndInstructionsFile | null)

const importPropertiesSwitch = ref(false)
const importInstructionsSwitch = ref(false)

const toast = useToast()

const emit = defineEmits(['success'])

const handleProperties = (nextCallback: any) => {
  return (propertiesDto: PropertiesDTO) => {
    properties.value = propertiesDto
    nextCallback()
  }
}

const handleOperations = (nextCallback: any) => {
  return (memAccesses: MemoryAccessDTO) => {
    operations.value = memAccesses
    nextCallback()
  }
}

const handleSuccess = () => {
  emit('success', properties.value, operations.value)
}

const handleFileUpload = async (event: any) => {
  const file = event.files[0]
  if (!file) {
    alert(t('error.file_not_found'))
    return
  }

  try {
    const propertiesAndInstructionsFile = await new PropertiesAndInstructionsFile()
    await propertiesAndInstructionsFile.readFromFile(file)

    showDialog.value = true

    importFile.value = propertiesAndInstructionsFile
  } catch (error: any) {
    alert(t(error.message))
  }
}

const handleDialog = () => {
  if (importFile.value) {
    if (importInstructionsSwitch.value) {
      operations.value = importFile.value.getInstructions()
    }
    if (importPropertiesSwitch.value) {
      properties.value = importFile.value.getProperties()
    }

    toast.add({
      severity: 'success',
      summary: t('toast.import_success'),
      // detail: 'Message Content',
      life: 3000
    })
    showDialog.value = false
    // properties.value = importFile.value.getProperties()
    // operations.value = importFile.value.getInstructions()
    // console.log('properties', properties.value)
    // console.log('operations', operations.value)
  }
}
</script>

<template>
  <h1 class="text-2xl font-bold text-center">{{ $t('configs.title') }}</h1>
  <div class="flex justify-center">
    <div class="md:w-[55%] w-full">
      <Stepper>
        <StepperPanel :header="$t('configs.parameters')">
          <template #content="{ nextCallback }">
            <div class="flex flex-col h-[12rem]">
              <div
                class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-md bg-surface-0 dark:bg-surface-950"
              >
                <div class="card flex justify-end mr-10 mt-5 mb-5">
                  <FileUpload
                    mode="basic"
                    name="properties"
                    accept=".json"
                    :maxFileSize="1000000"
                    :chooseLabel="$t('global.btn_upload')"
                    :auto="true"
                    @uploader="handleFileUpload"
                    customUpload
                  />
                  <Dialog
                    v-model:visible="showDialog"
                    :header="$t('global.btn_upload')"
                    :style="{ width: '25rem' }"
                  >
                    <div
                      class="flex items-center gap-3 mb-3"
                      v-if="importFile?.getInstructions().getOperations().length"
                    >
                      <label for="importInstructionsSwitch" class="font-semibold w-[6rem]">{{
                        t('configs.accesses')
                      }}</label>
                      <InputSwitch
                        id="importInstructionsSwitch"
                        v-model="importInstructionsSwitch"
                      />
                    </div>

                    <div v-if="importFile?.getProperties()" class="flex items-center gap-3 mb-3">
                      <label for="importPropertiesSwitch" class="font-semibold w-[6rem]">
                        {{ t('configs.parameters') }}
                      </label>
                      <InputSwitch id="importPropertiesSwitch" v-model="importPropertiesSwitch" />
                    </div>

                    <div class="flex justify-end gap-2">
                      <Button
                        type="button"
                        label="Cancel"
                        severity="secondary"
                        @click="showDialog = false"
                      ></Button>
                      <Button
                        type="button"
                        label="Save"
                        @click="handleDialog"
                        :disabled="!importPropertiesSwitch && !importInstructionsSwitch"
                      ></Button>
                    </div>
                  </Dialog>
                </div>
                <div class="font-medium">
                  <div>
                    <Properties
                      :fileProperties="properties as PropertiesDTO"
                      @properties="(() => handleProperties(nextCallback))()"
                    />
                  </div>
                </div>
              </div>
            </div>
            <!-- <div class="flex pt-4 justify-end" v-if="properties">
            <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="nextCallback" />
          </div> -->
          </template>
        </StepperPanel>
        <StepperPanel :header="$t('configs.explainer')">
          <template #content="{ prevCallback, nextCallback }">
            <div class="flex flex-col">
              <div
                class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-md bg-surface-0 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium"
              >
                <div class="mt-3">
                  <AdressDivision />

                  <ul class="list-disc list-inside">
                    <li>{{ properties?.getAddressSize() }} bits para o endereço</li>
                    <li>{{ properties?.getOffsetBits() }} bits para o offset</li>
                    <li>{{ properties?.getIndexBits() }} bits para o índice</li>
                    <li>{{ properties?.getTagBits() }} bits para a tag</li>
                    <!-- tamanho da cache -->
                    <li>
                      tamanho da cache: {{ properties?.getCacheSize() }} Bytes ({{
                        properties?.getBlockNumber()
                      }}
                      <span>blocos *</span> {{ properties?.getBlockSize() }}B)
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="flex pt-4 justify-between">
              <Button
                :label="$t('global.btn_back')"
                severity="secondary"
                icon="pi pi-arrow-left"
                @click="prevCallback"
              />
              <Button
                :label="$t('global.btn_next')"
                icon="pi pi-arrow-right"
                iconPos="right"
                @click="nextCallback"
              />
            </div>
          </template>
        </StepperPanel>
        <StepperPanel :header="$t('configs.accesses')">
          <template #content="{ prevCallback }">
            <div class="flex flex-col">
              <div
                class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-md bg-surface-0 dark:bg-surface-950 px-8"
              >
                <div class="card flex justify-end mt-5"></div>
                <MemoryAccess
                  :properties="properties as PropertiesDTO"
                  :operations="operations as MemoryAccessDTO"
                  @operations="(() => handleOperations(handleSuccess))()"
                >
                  <FileUpload
                    mode="basic"
                    name="properties"
                    accept=".json"
                    :maxFileSize="1000000"
                    :chooseLabel="$t('global.btn_upload')"
                    :auto="true"
                    @uploader="handleFileUpload"
                    customUpload
                  />
                </MemoryAccess>
              </div>
            </div>
            <div class="flex pt-4 justify-between">
              <Button
                :label="$t('global.btn_back')"
                severity="secondary"
                icon="pi pi-arrow-left"
                @click="prevCallback"
              />
              <!-- <Button
                v-if="properties"
                :label="$t('global.btn_finish')"
                icon="pi pi-arrow-right"
                iconPos="right"
                @click="handleSuccess"
              /> -->
            </div>
          </template>
        </StepperPanel>
      </Stepper>
    </div>
  </div>
</template>

<style scoped>
.p-stepper {
  flex-basis: 50rem;
}
</style>
