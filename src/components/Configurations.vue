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

const openOneDrive = () =>
  window.open(
    'https://myipleiria-my.sharepoint.com/:f:/r/personal/nuno_veiga_ipleiria_pt/Documents/Projetos/SC-CacheSim?csf=1&web=1&e=aknHXK'
  )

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
  <div>
    <h1 class="text-2xl font-bold text-center">{{ $t('configs.title') }}</h1>
    <div class="flex justify-center">
      <div class="md:w-[55%] w-full">
        <Stepper>
          <StepperPanel :header="$t('configs.parameters')">
            <template #content="{ nextCallback }">
              <div class="flex flex-col">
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
                    <Button
                      class="ml-3"
                      icon="pi pi-external-link"
                      @click="openOneDrive"
                      aria-label="Search"
                      :label="$t('global.btn_library')"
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
                          :label="t('global.btn_upload')"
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
                        @propertiesUpdated="console.log('oi')"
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
                  class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-md bg-surface-0 dark:bg-surface-950 flex-auto flex flex-col justify-center items-center font-medium"
                >
                  <div>
                    <div class="mt-3">
                      <AdressDivision
                        :addressSize="properties?.getAddressSize()"
                        :blockBits="properties?.getBlockAddressBits()"
                        :tagBits="properties?.getTagBits()"
                        :offsetBits="properties?.getOffsetBits()"
                        :indexBits="properties?.getIndexBits()"
                      />

                      <ul class="list-disc list-inside">
                        <!-- tamanho da cache -->
                        <li>
                          {{ $t('global.cache_size') }}:
                          {{
                            (properties?.getCacheSize() || 0) >= 1024
                              ? (properties?.getCacheSize() || 0) / 1024 + 'kB'
                              : properties?.getCacheSize() + 'B'
                          }}
                          ({{ properties?.getBlockNumber() }} <span>blocos *</span>
                          {{ properties?.getBlockSize() }}B)
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div class="flex pt-4 justify-between w-full pl-10 pr-10 mb-5">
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
                </div>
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
                    <template v-slot:import>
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
                    </template>

                    <template v-slot:back>
                      <Button
                        :label="$t('global.btn_back')"
                        severity="secondary"
                        icon="pi pi-arrow-left"
                        @click="prevCallback"
                      />
                    </template>
                  </MemoryAccess>

                  <!-- <div class="flex pt-4 justify-between pb-20">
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
               </div>  -->
                </div>
              </div>
            </template>
          </StepperPanel>
        </Stepper>
      </div>
    </div>
    <div class="mt-32">
      <figure class="max-w-screen-md mx-auto text-center">
        <svg
          class="w-10 h-10 mx-auto mb-3 text-gray-400 dark:text-gray-600"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 18 14"
        >
          <path
            d="M6 0H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3H2a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3h-1a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Z"
          />
        </svg>
        <blockquote>
          <p class="text-2xl italic font-medium text-gray-500 dark:text-white text-opacity-30">
            “A good cache makes the complexity of software design worthwhile by solving the
            performance bottleneck between processors and memory.”
          </p>
        </blockquote>
        <figcaption class="flex items-center justify-center mt-6 space-x-3 rtl:space-x-reverse">
          <div
            class="flex items-center divide-x-2 rtl:divide-x-reverse divide-gray-500 dark:divide-gray-700 text-opacity-60"
          >
            <cite class="pe-3 font-medium text-gray-900 dark:text-white text-opacity-40"
              >David A. Patterson</cite
            >
            <cite class="ps-3 text-sm text-gray-500 dark:text-gray-400 text-opacity-70"
              >Computer Architecture: A Quantitative Approach</cite
            >
          </div>
        </figcaption>
      </figure>
    </div>
  </div>
</template>

<style scoped>
.p-stepper {
  flex-basis: 50rem;
}
</style>
