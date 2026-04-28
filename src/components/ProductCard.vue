<script setup lang="ts">
import type { Product } from "../types/product";

defineProps<{
  product: Product;
}>();
</script>

<template>
  <div class="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
    <img
      :src="product.thumbnail"
      alt="product"
      class="w-full h-40 object-cover rounded-md mb-3"
    />

    <h3 class="font-semibold text-lg mb-1">
      {{ product.title }}
    </h3>

    <p class="text-gray-500 text-sm mb-2">
      {{ product.category }}
    </p>

    <p class="text-blue-600 font-bold text-lg">
      ${{ product.price }}
    </p>
  </div>
</template>