const BASE_URL = "https://dummyjson.com";

export async function fetchProducts() {
  try {
    const response = await fetch(`${BASE_URL}/products`);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();
    return data.products; // important: API returns { products: [...] }
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
}