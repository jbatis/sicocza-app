
// Une partes de una URL asegurando que no haya barras duplicadas
export function joinUrl(...parts: (string | undefined | null)[]): string {
  return parts
    .filter(Boolean)
    .map(p => String(p).replace(/(^\/+|\/+$)/g, ''))
    .join('/')
    .replace(/^([^:]+:)(\/{0,2})/, '$1//'); // preserva esquema http(s)://
}