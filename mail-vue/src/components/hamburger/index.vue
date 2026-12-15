<template>
  <button v-lens.press type="button" :aria-label="$t('sidebar')" :aria-expanded="isActive">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="4"/>
      <path d="M9 4v16"/>
      <path v-if="isActive" d="M5 9h2m-2 3h2m-2 3h2"/>
    </svg>
  </button>
</template>

<script setup>
defineProps({isActive: Boolean})
</script>
