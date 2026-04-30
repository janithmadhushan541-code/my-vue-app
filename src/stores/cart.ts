import { defineStore } from 'pinia'

export interface Product {
  id: number
  title: string
  price: number
  thumbnail: string
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    cart: [] as Product[]
  }),

  actions: {
    addToCart(product: Product) {
      const exists = this.cart.find(p => p.id === product.id)
      if (!exists) {
        this.cart.push(product)
      }
    },

    removeFromCart(id: number) {
      this.cart = this.cart.filter(p => p.id !== id)
    }
  },

  getters: {
    totalItems: (state) => state.cart.length,
    totalPrice: (state) =>
      state.cart.reduce((total, item) => total + item.price, 0)
  }
})