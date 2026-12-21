/** Junta BASE_URL e o caminho lógico sem barra dupla. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  return base + "/" + path.replace(/^\/+/, "");
}
