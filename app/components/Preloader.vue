<template>
  <div
      v-show="visible"
      class="fixed inset-0 z-[9999] flex items-center justify-center
           bg-white/90 dark:bg-gray-900/90"
  >
    <img src="/cat.gif" alt="Loading..." class="w-50 h-50" />
  </div>
</template>

<script setup>
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})
</script>

<style lang="scss" scoped>

</style>