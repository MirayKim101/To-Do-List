<template>
  <div class="flex flex-col gap-4">
    <CardTask
        @delete="$emit('delete', $event)"
        :task="task"
        v-for="task in tasks"
        :key="task.id"/>

  </div>
</template>

<script setup>
const props = defineProps({
  tasks: {
    type: Array,
  }
})

const emits = defineEmits(['delete'])

</script>

<style lang="scss" scoped>

</style>