const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3008';
const API_ACCESS_TOKEN = import.meta.env.VITE_API_ACCESS_TOKEN;

export function getUploadUrl(documentPhoto: string) {
  return `${API_URL}${documentPhoto}`;
}

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const isFormData = options?.body instanceof FormData;

  const headers: HeadersInit = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(API_ACCESS_TOKEN ? { Authorization: `Bearer ${API_ACCESS_TOKEN}` } : {}),
    ...options?.headers,
  };

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const contentType = response.headers.get("content-type") ?? "";
    const body = contentType.includes("application/json")
      ? await response.json().catch(() => null)
      : await response.text().catch(() => null);

    throw new Error(
      body?.message ??
        (typeof body === "string" && body.length > 0
          ? body
          : `Request failed with status ${response.status}`)
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}
