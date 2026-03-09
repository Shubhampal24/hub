const API_BASE = import.meta.env.VITE_API_URL || '';

export async function apiGet(path: string) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    const payload = await safeJson(response);
    throw new Error(payload?.message || `Request failed: ${response.status}`);
  }
  return response.json();
}

export async function apiPost(path: string, body: unknown) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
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
