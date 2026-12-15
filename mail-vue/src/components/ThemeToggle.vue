<template>
  <button v-lens.press class="theme-toggle" type="button" :title="t(ui.dark ? 'lightTheme' : 'darkTheme')"
          :aria-label="t(ui.dark ? 'lightTheme' : 'darkTheme')" @click="toggle">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
         stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <g v-if="ui.dark">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
      </g>
      <path v-else d="M20.7 13.5A9 9 0 0 1 10.5 3.3a9 9 0 1 0 10.2 10.2Z"/>
    </svg>
  </button>
</template>

<script setup>
import {useI18n} from 'vue-i18n'
import {useUiStore} from '@/store/ui.js'
import {changeDark} from '@/utils/theme.js'

const ui = useUiStore()
const {t} = useI18n()

function toggle(event) {
  const {left, top, width, height} = event.currentTarget.getBoundingClientRect()
  changeDark(!ui.dark, {x: left + width / 2, y: top + height / 2})
}
</script>
