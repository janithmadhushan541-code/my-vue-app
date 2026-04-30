<template>
  <div :class="{ dark: isDark }" class="min-h-screen bg-gray-100 dark:bg-gray-900">

    <!-- NAVBAR -->
    <NavBar
      :cartCount="cart.length"
      :isDark="isDark"
      @toggle-dark="toggleDark"
      @open-cart="showCart = true"
    />

    <!-- SEARCH -->
    <div class="p-4 flex justify-center">
      <input
        v-model="search"
        type="text"
        placeholder="Search products..."
        class="w-full md:w-1/2 px-4 py-2 rounded-lg border dark:bg-gray-800 dark:text-white"
      />
    </div>

    <!-- PRODUCTS -->
    <div class="p-6 min-h-screen">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">

        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          @add-to-cart="addToCart"
          @view-product="openProduct"
        />

      </div>
    </div>

    <!-- CART -->
    <Cart
      v-if="showCart"
      :cart="cart"
      @close="showCart = false"
      @remove="removeFromCart"
    />

    <!-- PRODUCT DETAILS MODAL -->
    <div
      v-if="selectedProduct"
      class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
    >

      <div class="bg-white dark:bg-gray-900 w-[90%] md:w-[600px] p-6 rounded-lg relative">

        <button
          @click="selectedProduct = null"
          class="absolute top-3 right-3 text-red-500 text-xl"
        >
          ✕
        </button>

        <img
          :src="selectedProduct.image"
          class="w-full h-64 object-contain bg-white rounded"
        />

        <h2 class="text-xl font-bold mt-4 text-gray-800 dark:text-white">
          {{ selectedProduct.title }}
        </h2>

        <p class="text-green-600 font-bold mt-2 text-lg">
          ${{ selectedProduct.price }}
        </p>

        <p class="text-gray-600 dark:text-gray-300 mt-2 text-sm">
          {{ selectedProduct.description }}
        </p>

        <button
          @click="addToCart(selectedProduct)"
          class="mt-4 w-full bg-green-500 text-white py-2 rounded"
        >
          Add to Cart
        </button>

      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import NavBar from './components/NavBar.vue'
import ProductCard from './components/ProductCard.vue'
import Cart from './components/Cart.vue'

type Product = {
  id: number
  title: string
  price: number
  image: string
  description: string
}

const isDark = ref(false)
const showCart = ref(false)
const search = ref("")
const selectedProduct = ref<Product | null>(null)

const products = ref<Product[]>([])
const cart = ref<Product[]>([])

function toggleDark() {
  isDark.value = !isDark.value
}

function addToCart(product: Product) {
  cart.value.push(product)
}

function removeFromCart(index: number) {
  cart.value.splice(index, 1)
}

function openProduct(product: Product) {
  selectedProduct.value = product
}

const filteredProducts = computed(() => {
  return products.value.filter(p =>
    p.title.toLowerCase().includes(search.value.toLowerCase())
  )
})

onMounted(async () => {
  const res = await fetch('https://fakestoreapi.com/products')
  products.value = await res.json()
})
</script>