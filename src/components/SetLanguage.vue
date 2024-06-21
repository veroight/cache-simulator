<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const { t } = useI18n()

function setLanguage(lang: string) {
  //mostrar um pop-up de confirmação
  if (confirm(t('global.change_language_confirmation'))) {
    locale.value = lang
  }
}
</script>

<template>
  <div>
    <button @click="setLanguage('en-US')" :class="{ 'font-bold': locale == 'en-US' }">
      English |
    </button>
    <button @click="setLanguage('pt-PT')" :class="{ 'font-bold': locale == 'pt-PT' }">
      Português
    </button>
  </div>
</template>
