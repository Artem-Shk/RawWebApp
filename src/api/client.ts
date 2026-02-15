const base = import.meta.env.VITE_API_URL ?? ''

async function fetchApi<T>(path: string): Promise<T> {
  const url = base ? `${base}${path}` : path
  const res = await fetch(url)
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`)
  return res.json()
}

export async function fetchLineData() {
  return fetchApi<import('@/types/chart').LineApiResponse>('/api/line')
}

export async function fetchBarData() {
  return fetchApi<import('@/types/chart').BarApiResponse>('/api/bar')
}

export async function fetchPieData() {
  return fetchApi<import('@/types/chart').PieApiResponse>('/api/pie')
}
