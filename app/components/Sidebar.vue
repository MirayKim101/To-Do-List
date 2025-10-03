<template>
  <UDashboardSidebar collapsible resizable>
    <!-- Header -->
    <template #header="{ collapsed }">
      <span v-if="!collapsed" class="font-bold">Армянский To-Do List</span>
      <UIcon v-else name="i-simple-icons-nuxtdotjs" class="size-5 text-primary mx-auto"/>
    </template>

    <!-- Content -->
    <template #default="{ collapsed }">
      <UButton
          :label="collapsed ? undefined : 'Search...'"
          icon="i-lucide-search"
          color="neutral"
          variant="outline"
          block
          :square="collapsed"
      >
        <template v-if="!collapsed" #trailing>
          <div class="flex items-center gap-0.5 ms-auto">
            <UKbd value="meta" variant="subtle"/>
            <UKbd value="K" variant="subtle"/>
          </div>
        </template>
      </UButton>


      <UNavigationMenu
          :collapsed="collapsed"
          :items="items[0]"
          orientation="vertical"

      />

      <UNavigationMenu
          :collapsed="collapsed"
          :items="items[1]"
          orientation="vertical"
          class="mt-auto"
      />
    </template>


  </UDashboardSidebar>
</template>

<script setup>
const items = [[
  {
    label: 'TaskList',
    icon: 'i-lucide-list-todo',
    badge: '0',
    to: '/',
    active: true
  },

  {
    label: 'Settings',
    icon: 'i-lucide-settings',
    defaultOpen: true,
    children: [
      {label: 'General'},
    ]
  }
]]
</script>

