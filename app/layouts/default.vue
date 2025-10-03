<template>
  <div class="flex h-screen">
    <Sidebar class="w-64 border-r" />

    <main class="flex-1 overflow-auto p-6">
      <slot />
    </main>
  </div>

  <Preloader :visible="loading" />

</template>

<script setup>
import Preloader from '~/components/Preloader.vue'

const loading = ref(false)


onMounted(() => {
  loading.value = true
  setTimeout(() => (loading.value = false), 2000)
})
</script>