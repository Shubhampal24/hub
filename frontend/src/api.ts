const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4001";

function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

export async function apiGet(path: string) {
  console.log("[Frontend API Log] GET Request to:", path);

  const response = await fetch(`${API_BASE}${path}`, {
    headers: getAuthHeaders()
  });

  if (!response.ok) {
    const payload = await safeJson(response);
    throw new Error(payload?.message || `Request failed: ${response.status}`);
  }

  return response.json();
}

export async function apiPost(path: string, body: unknown) {
  console.log("[Frontend API Log] POST Request to:", path);

  const response = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const payload = await safeJson(response);
    throw new Error(payload?.message || `Request failed: ${response.status}`);
  }

  return response.json();
}

async function safeJson(response: Response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}