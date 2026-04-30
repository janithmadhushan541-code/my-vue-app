<template>
  <div class="fixed right-0 top-0 w-96 h-full bg-white dark:bg-gray-900 shadow-2xl flex flex-col">

    <div class="flex justify-between items-center p-4 border-b dark:border-gray-700">
      <h2 class="text-xl font-bold text-gray-800 dark:text-white">Cart</h2>
      <button @click="$emit('close')" class="text-red-500 text-xl">✕</button>
    </div>

    <div v-if="cart.length === 0" class="flex-1 flex items-center justify-center text-gray-500">
      Cart is empty
    </div>

    <div class="flex-1 overflow-y-auto p-4 space-y-3">

      <div
        v-for="(item, index) in cart"
        :key="index"
        class="flex items-center gap-3 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg"
      >

        <img
          :src="item.image"
          class="w-14 h-14 object-contain bg-white rounded"
        />

        <div class="flex-1">
          <p class="text-sm font-semibold text-gray-800 dark:text-white">
            {{ item.title }}
          </p>
          <p class="text-sm text-gray-500">
            ${{ item.price }}
          </p>
        </div>

        <button
          @click="$emit('remove', index)"
          class="text-red-500 font-bold"
        >
          ✕
        </button>

      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
defineProps<{
  cart: {
    title: string
    price: number
    image: string
  }[]
}>()
</script>