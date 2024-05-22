<script setup lang="ts">
import Stepper from 'primevue/stepper'
import StepperPanel from 'primevue/stepperpanel'
import Button from 'primevue/button'
import FileUpload from 'primevue/fileupload'
import Properties from './Properties.vue'
import { PropertiesDTO } from '@/domain/dtos/PropertiesDTO'
import { ref } from 'vue'
import { PropertiesFile } from '@/domain/JsonFile'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const properties = ref(null as PropertiesDTO | null)

const showProperties = ref(false)

const emit = defineEmits(['success'])

const handleProperties = (nextCallback: any) => {
  return (propertiesDto: PropertiesDTO) => {
    properties.value = propertiesDto
    nextCallback()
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
                class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-md bg-surface-0 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium"
              >
                <div v-if="showProperties">
                  <Properties
                    :fileProperties="properties"
                    @properties="(() => handleProperties(nextCallback))()"
                  />
                </div>

                <div v-if="!showProperties" class="card flex justify-center">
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
                  Como o endereço possui {{ properties?.getAddressSize() }} bits, temos então:
                  <ul class="list-disc list-inside">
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
            <div class="flex flex-col h-[12rem]">
              <div
                class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-md bg-surface-0 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium"
              >
                <h1>Configurar acessos(todo)</h1>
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
