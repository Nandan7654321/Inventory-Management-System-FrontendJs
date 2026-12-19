import apiClient from "./apiClient";

// A product from the API looks like:
// { productId, productCode, productName, description, unitPrice, quantity,
//   stockStatus, isActive, categoryId, categoryName, createdAt, updatedAt }

// The list answer is an object: { items, totalCount, page, pageSize, totalPages }
export async function getProducts(params) {
  const response = await apiClient.get("/api/products", { params });
  return response.data;
}

// The summary answer is: { totalProducts, activeProducts, lowStockProducts, outOfStockProducts }
export async function getProductSummary() {
  const response = await apiClient.get("/api/products/summary");
  return response.data;
}

export async function createProduct(data) {
  const response = await apiClient.post("/api/products", data);
  return response.data;
}

export async function updateProduct(id, data) {
  const response = await apiClient.put(`/api/products/${id}`, data);
  return response.data;
}

export async function deleteProduct(id) {
  await apiClient.delete(`/api/products/${id}`);
}
