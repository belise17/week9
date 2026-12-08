import client from "./client";

export async function fetchProducts({ limit = 12, skip = 0, query = "", category = "" , signal } = {}) {
  let url = "/products";
  if (query.trim()) {
    url = `/products/search?q=${encodeURIComponent(query.trim())}`;
  } else if (category) {
    url = `/products/category/${encodeURIComponent(category)}`;
  }

  const response = await client.get(url, {
    params: { limit, skip },
    signal,
  });
  return response.data;
}

export async function fetchProduct(id, signal) {
  const response = await client.get(`/products/${id}`, { signal });
  return response.data;
}

export async function fetchCategories(signal) {
  const response = await client.get("/products/category-list", { signal });
  return response.data;
}
