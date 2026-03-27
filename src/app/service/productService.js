const BASE_URL = "https://homework-api.noevchanmakara.site/api/v1/products";

export async function getAllProducts() {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();
    return data.payload || []; 
  } catch (error) {
    console.error("Error fetching products:", error);
    return []; 
  }
}