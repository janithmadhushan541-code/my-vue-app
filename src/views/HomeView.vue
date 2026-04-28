<script setup lang="ts">
import { ref, onMounted } from "vue";
import { fetchProducts } from "../services/api";
import type { Product } from "../types/product";
import ProductCard from "../components/ProductCard.vue";

const products = ref<Product[]>([]);
const loading = ref(true);

onMounted(async () => {
  products.value = await fetchProducts();
  loading.value = false;
});
</script>

<template>
  <div>
    <h2 class="text-2xl font-bold mb-6 text-center">Products</h2>

    <div v-if="loading" class="text-center text-gray-500">
      Loading products...
    </div>

    <div
      v-else
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>