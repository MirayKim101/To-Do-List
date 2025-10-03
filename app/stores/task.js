import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTaskStore = defineStore('task', () => {
    const selectedIds = ref([])

    function toggleSelect(id) {
        if (selectedIds.value.includes(id)) {
            selectedIds.value = selectedIds.value.filter(i => i !== id)
        } else {
            selectedIds.value.push(id)
        }
    }

    function selectAll(ids) {
        selectedIds.value = [...ids]
    }

    function clearSelection() {
        selectedIds.value = []
    }

    const isAllSelected = (allIds) => computed(() => {
        return allIds.length > 0 && allIds.every(id => selectedIds.value.includes(id))
    })

    return { selectedIds, toggleSelect, selectAll, clearSelection, isAllSelected }
})
