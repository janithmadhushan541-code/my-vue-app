<script setup lang="ts">
import { onMounted } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { useProducts } from '../composables/useProducts'

const {
  loading,
  error,
  searchQuery,
  filteredProducts,
  loadProducts
} = useProducts()

onMounted(() => {
  loadProducts()
})
</script>

<template>
  <div>
    <h2 class="text-2xl font-bold mb-4">Products</h2>

    <!-- 🔍 Search Bar -->
    <input
      v-model="searchQuery"
      type="text"
      placeholder="Search products..."
      class="w-full p-3 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
    />

    <!-- Loading -->
    <p v-if="loading">Loading...</p>

    <!-- Error -->
    <p v-else-if="error" class="text-red-500">
      {{ error }}
    </p>

    <!-- Products -->
    <div
      v-else
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
    >
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- No Results -->
    <p v-if="!loading && filteredProducts.length === 0" class="mt-4 text-gray-500">
      No products found.
    </p>
  </div>
</template>