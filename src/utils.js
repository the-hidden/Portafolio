/**
 * Resuelve rutas de archivos de /public respetando la "base" de Vite.
 * Las URL externas (https://...) se devuelven sin cambios.
 */
export function assetUrl(path) {
  if (/^https?:\/\//.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
