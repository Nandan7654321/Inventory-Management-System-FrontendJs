import apiClient from "./apiClient";

// A category from the API looks like:
// { categoryId, categoryName, description, productCount, createdAt, updatedAt }

export async function getCategories(search) {
  const response = await apiClient.get("/api/categories", {
    params: { search },
  });
  return response.data;
}

export async function createCategory(data) {
  const response = await apiClient.post("/api/categories", data);
  return response.data;
}

export async function updateCategory(id, data) {
  const response = await apiClient.put(`/api/categories/${id}`, data);
  return response.data;
}

export async function deleteCategory(id) {
  await apiClient.delete(`/api/categories/${id}`);
}
