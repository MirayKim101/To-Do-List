<template>
  <USlideover
      v-model="isOpen"
      title="Добавить заметку"
      close-icon="i-lucide-arrow-right">


    <UButton
        icon="i-lucide-sticky-note"
        color="primary"
        variant="outline"
        class="cursor-pointer"
        @click="isOpen = true"
        label="Добавить заметку"/>

    <template #body>
      <UForm @submit="handleSubmit" class="flex flex-col gap-4 p-4">
        <UInput v-model="title" placeholder="Заголовок заметки" />
        <UTextarea v-model="description" placeholder="Текст заметки" :rows="4" />

        <p v-if="errorMessage" class="text-red-500 text-sm">{{ errorMessage }}</p>

        <UButton type="submit" color="primary" class="self-end">
          Сохранить
        </UButton>
      </UForm>
    </template>
  </USlideover>
</template>

<script setup>
const props = defineProps({
  errorMessage: String,
});


const emits = defineEmits(["submit"]);

const isOpen = ref(false);
const title = ref("");
const description = ref("");

const handleSubmit = () => {
  if (!title.value.trim()) return;

  emits("submit", {
    title: title.value,
    description: description.value,
  });

  title.value = "";
  description.value = "";
  isOpen.value = false;
};
</script>

<style lang="scss" scoped>

</style>