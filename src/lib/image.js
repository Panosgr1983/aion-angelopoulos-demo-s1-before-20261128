// image path helper — honours Vite BASE_URL so the demo works at root and sub-path.
const base = import.meta.env.BASE_URL

export const img = (p) => `${base}${String(p).replace(/^\//, '')}`

export const priority = { fetchpriority: 'high' }
