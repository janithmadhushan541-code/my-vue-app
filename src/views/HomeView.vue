<script setup lang="ts">
import { ref, onMounted } from "vue";
import { fetchProducts } from "../services/api";
import type { Product } from "../types/product";

const products = ref<Product[]>([]);
const loading = ref(true);

onMounted(async () => {
  products.value = await fetchProducts();
  loading.value = false;
});
</script>

<template>
  <div>
    <h2 class="text-2xl font-bold mb-4">Products</h2>

    <div v-if="loading" class="text-gray-500">
      Loading products...
    </div>

    <div v-else>
      <ul>
        <li
          v-for="product in products"
          :key="product.id"
          class="border p-3 mb-2 rounded"
        >
          <h3 class="font-semibold">{{ product.title }}</h3>
          <p>${{ product.price }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>