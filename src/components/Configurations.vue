<script setup lang="ts">
import Stepper from 'primevue/stepper'
import StepperPanel from 'primevue/stepperpanel'
import Button from 'primevue/button'
import FileUpload from 'primevue/fileupload'
import Properties from './Properties.vue'
import MemoryAccess from './MemoryAccess.vue'
import { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'
import { MemoryAccessDTO } from '@/domain/dtos/MemoryAccessDTO'
import { ref } from 'vue'
import { PropertiesFile } from '@/domain/JsonFile'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const properties = ref(null as PropertiesDTO | null)
const operations = ref(MemoryAccessDTO)

const showProperties = ref(true)

const emit = defineEmits(['success'])

const handleProperties = (nextCallback: any) => {
  return (propertiesDto: PropertiesDTO) => {
    properties.value = propertiesDto
    nextCallback()
  }
}

const handleOperations = (nextCallback: any) => {
  console.log('handleOperations')
  // TODO: validar as operações com base nas propriedades (tamanho do endereco, etc.)
  return (memAccesses: MemoryAccessDTO) => {
    console.log('Configurations: operations', memAccesses)
    operations.value = memAccesses
    // nextCallback()
  }
}

const handleSuccess = () => {
  emit('success', properties.value)
}

const handleFileUpload = async (event: any) => {
  const file = event.files[0]
  if (!file) {
    alert(t('error.file_not_found'))
    return
  }

  try {
    const propertiesFile = new PropertiesFile()
    properties.value = await propertiesFile.readFromFile(file)
    console.log('properties', properties.value)
    showProperties.value = true
  } catch (error: any) {
    alert(t(error.message))
  }
}
</script>

<template>
  <h1 class="text-2xl font-bold text-center">{{ $t('configs.title') }}</h1>

  <div class="flex justify-center">
    <div class="w-1/2">
      <Stepper>
        <StepperPanel :header="$t('configs.parameters')">
          <template #content="{ nextCallback }">
            <div class="flex flex-col h-[12rem]">
              <div
                class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-md bg-surface-0 dark:bg-surface-950"
              >
                <div class="card flex justify-end mr-10 mt-5">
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
            <div class="flex flex-col h-[12rem]">
              <div
                class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-md bg-surface-0 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium"
              >
                <div class="">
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
                <MemoryAccess @operations="(() => handleOperations(handleSuccess))()" />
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
                v-if="properties"
                :label="$t('global.btn_finish')"
                icon="pi pi-arrow-right"
                iconPos="right"
                @click="handleSuccess"
              />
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
