<template>
  <UPage>

    <UPageHeader>
      <h1 class="text-2xl font-bold">Task List</h1>

    </UPageHeader>
    <UPageBody>
      <div class="flex gap-3 mb-6">
        <SlideModal :error-message="errorMessage" @submit="handleAdd">
          Добавить заметку

        </SlideModal>

        <UButton
            @click="allSelected ? taskStore.clearSelection() : taskStore.selectAll(taskIds)"

            icon="i-lucide-check-square" color="neutral" variant="outline" class="cursor-pointer">
          {{ allSelected ? 'Снять выделение' : 'Выделить все' }}

        </UButton>
        <UButton
            v-if="hasSelection"
            icon="i-lucide-trash"
            color="red"
            variant="solid"
            class="cursor-pointer"

        >
          Удалить выделенные
        </UButton>
        <UButton
            @click="handleDeleteAll"
            icon="i-lucide-trash-2"
            color="red"
            variant="solid"
            class="cursor-pointer"
        >
          Удалить все
        </UButton>
      </div>


      <ListTasks
          :tasks="tasks"
          @delete="handleDelete"

      />
    </UPageBody>

  </UPage>
</template>


<script setup>
import {useTaskStore} from "@/stores/task";

const {data: tasks, isLoading, isError, refetch} = useGetTasks();
const {mutate: addTask} = useAddTask();
const {mutate: deleteTask} = useDeleteTask();
const { mutate: deleteAll } = useDeleteAll();


const queryClient = useQueryClient();

const errorMessage = ref("");

const taskStore = useTaskStore();

const hasSelection = computed(() => taskStore.selectedIds.length > 2)
const taskIds = computed(() => (tasks.value ? tasks.value.map(t => t.id) : []))
const allSelected = computed(() => {
  return taskIds.value.length > 0 && taskIds.value.every(id => taskStore.selectedIds.includes(id))
})

const handleDelete = (id) => {
  deleteTask(id, {
    onSuccess: () => {
      queryClient.setQueryData(['todos'], (old) => {
        if (!old) return [];
        return old.filter((task) => task.id !== id);
      });

    },
  });
};

const handleAdd = ({title, description}) => {
  errorMessage.value = "";

  addTask(
      {title, description},
      {
        onSuccess: (res) => {
          if (!res.success) {
            errorMessage.value = res.message;
            return;
          }
          queryClient.invalidateQueries(["todos"]);
        },
        onError: () => {
          errorMessage.value = "Ошибка добавления задачи";
        },
      }
  );
};

const handleDeleteAll = () => {
  deleteAll(null, {
    onSuccess: () => {
      queryClient.setQueryData(['todos'], []);
    }
  });
};
</script>