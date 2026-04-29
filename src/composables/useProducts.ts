import { ref, computed } from 'vue'
import type { Product } from '../types/product'
import { fetchProducts } from '../services/api'

export const useProducts = () => {
  const products = ref<Product[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  // NEW: search state
  const searchQuery = ref<string>('')

  const loadProducts = async () => {
    loading.value = true
    error.value = null

    try {
      const data = await fetchProducts()
      products.value = data
    } catch (err) {
      error.value = 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  // NEW: computed filtered products
  const filteredProducts = computed<Product[]>(() => {
    if (!searchQuery.value) return products.value

    return products.value.filter((product) =>
      product.title.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  })

  return {
    products,
    loading,
    error,
    searchQuery,
    filteredProducts,
    loadProducts
  }
}