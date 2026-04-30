<template>
  <nav class="flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow">

    <h1 class="text-xl font-bold text-gray-800 dark:text-white">
      Shop
    </h1>

    <div class="flex gap-3 items-center">

      <button
        @click="$emit('toggle-dark')"
        class="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-black dark:text-white"
      >
        {{ isDark ? "Light" : "Dark" }}
      </button>

      <button
        @click="$emit('open-cart')"
        class="relative px-4 py-2 bg-blue-500 text-white rounded-full"
      >
        🛒
        <span class="absolute -top-2 -right-2 bg-red-500 text-xs px-2 py-1 rounded-full">
          {{ cartCount }}
        </span>
      </button>

    </div>

  </nav>
</template>

<script setup lang="ts">
defineProps<{
  cartCount: number
  isDark: boolean
}>()
</script>