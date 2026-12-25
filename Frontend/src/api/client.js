const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

export const businessApi = {
  listMyBusinesses: () => apiRequest("/businesses"),
  getById: (businessId) => apiRequest(`/businesses/${businessId}`),
  create: (payload) =>
    apiRequest("/businesses", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export const serviceApi = {
  listByBusiness: (businessId) =>
    apiRequest(`/services?businessId=${encodeURIComponent(businessId)}`),
  create: (payload) =>
    apiRequest("/services", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
