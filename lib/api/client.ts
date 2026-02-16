export async function apiFetch<T>(
  endpoint: string,
  params?: Record<string, string | number>
): Promise<T> {
  const url = new URL(endpoint, '/api/v1');
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.append(k, String(v)));
  }
  const res = await fetch(url.toString());
  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || 'API error');
  }
  return res.json();
}
