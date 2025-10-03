<template>
  <UCard
      @click="toggleSelect"
      :class="[
      'cursor-pointer bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200',
      selected ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900' : ''
    ]"
  >
    <h2 v-if="task.title" class="text-lg font-semibold text-gray-900 dark:text-white">
      {{ task.title }}
    </h2>

    <p v-if="task.description" class="text-gray-600 dark:text-gray-300">
      {{ task.description }}
    </p>

    <div v-if="task" class="flex justify-end gap-3">
      <UButton
          icon="i-lucide-edit"
          color="primary"
          variant="solid"
          class="cursor-pointer"
          @click.stop
      >
        Редактировать
      </UButton>
      <UButton
          @click.stop="$emit('delete', task.id)"
          icon="i-lucide-trash"
          color="red"
          variant="solid"
          class="cursor-pointer"
      >
        Удалить
      </UButton>
    </div>
  </UCard>
</template>

<script setup>

import { useTaskStore } from "@/stores/task";

const props = defineProps({
  task: {
    type: Object,
  }
});

const store = useTaskStore();

const selected = computed(() => store.selectedIds.includes(props.task.id));


const toggleSelect = () => {
  store.toggleSelect(props.task.id);
};

const emits = defineEmits(["delete"]);

</script>

<style lang="scss" scoped>

</style>