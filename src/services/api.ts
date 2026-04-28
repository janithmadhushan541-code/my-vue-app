import type { Product } from "../types/product";

const BASE_URL = "https://dummyjson.com";

interface ProductResponse {
  products: Product[];
}

export async function fetchProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${BASE_URL}/products`);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data: ProductResponse = await response.json();
    return data.products;
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
}