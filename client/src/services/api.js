// Looks for the Docker variable first, then falls back to local dev ports if missing
const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  process.env.VITE_API_BASE_URL ||
  "http://localhost:5000";

/**
 * Reusable network utility configuration for authenticated queries
 */
const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem("cc_token");

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, config);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "API query error occurred.");
  }
  return result;
};

// Decoupled API service actions
export const taskService = {
  getAll: () => request("/api/tasks", { method: "GET" }),
  create: (taskData) =>
    request("/api/tasks", { method: "POST", body: JSON.stringify(taskData) }),
  update: (id, updateData) =>
    request(`/api/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(updateData),
    }),
  delete: (id) => request(`/api/tasks/${id}`, { method: "DELETE" }),
};

export const studentService = {
  getAll: () => request("/api/students", { method: "GET" }),
};
