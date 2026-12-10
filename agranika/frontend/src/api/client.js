/**
 * Lumina Global - Centralized API Client
 * Configured for Node.js backend on Port 5004 with strict CORS credentials support.
 */

const BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:5004/api";

export async function apiClient(endpoint, { body, ...customConfig } = {}) {
  const token = localStorage.getItem("lumina_token") || localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(customConfig.headers || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config = {
    method: body ? "POST" : "GET",
    ...customConfig,
    headers,
    credentials: "include", // Required by backend CORS configuration (Access-Control-Allow-Credentials: true)
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const url = `${BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  try {
    const response = await fetch(url, config);

    // Handle session expiry / token invalidation
    if (response.status === 401) {
      // Clear credentials if token is invalid
      localStorage.removeItem("lumina_token");
      localStorage.removeItem("lumina_user");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMessage = data.message || data.error || `HTTP Error ${response.status}`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (error) {
    if (!error.status) {
      error.message = `Network error connecting to Lumina API at ${BASE_URL}: ${error.message}`;
    }
    throw error;
  }
}
