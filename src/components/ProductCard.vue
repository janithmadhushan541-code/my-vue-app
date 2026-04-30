<template>
  <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">

    <img
      :src="product.image"
      class="w-full h-48 object-contain bg-white rounded cursor-pointer"
      @click="$emit('view-product', product)"
    />

    <h2 class="text-sm font-bold mt-2 text-gray-800 dark:text-white">
      {{ product.title }}
    </h2>

    <p class="text-gray-600 dark:text-gray-300">
      ${{ product.price }}
    </p>

    <button
      @click="$emit('add-to-cart', product)"
      class="mt-3 w-full bg-green-500 text-white py-2 rounded"
    >
      Add to Cart
    </button>

  </div>
</template>

<script setup lang="ts">
defineProps<{
  product: {
    id: number
    title: string
    price: number
    image: string
    description: string
  }
}>()
</script>