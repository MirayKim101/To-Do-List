<template>
  <div class="flex h-screen">
    <!-- Sidebar -->
    <Sidebar class="w-64 border-r" />

    <!-- Основной контент -->
    <main class="flex-1 overflow-auto p-6">
      <slot />
    </main>
  </div>
</template>