/**
 * Utilidad centralizada de paginación para Supabase (PostgREST).
 *
 * Supabase limita por defecto cualquier `.select()` a 1000 filas incluso si se
 * indica `.limit(2000)` o `.limit(8000)`. Esta función recorre páginas de 1000
 * registros mediante `.range(from, to)` para evitar truncamientos silenciosos
 * en el Revisor, el Modo Delta, el Inspector de Familias y la exportación SQL.
 */
export async function fetchAllSupabaseRows<T = any>(
  createPagedQuery: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: any }>,
  options?: {
    readonly maxRows?: number;
    readonly pageSize?: number;
  }
): Promise<{ readonly data: T[]; readonly error: any }> {
  const pageSize = Math.max(1, Math.min(1000, options?.pageSize ?? 1000));
  const maxRows = Math.max(pageSize, options?.maxRows ?? 10000);
  const rows: T[] = [];

  for (let from = 0; from < maxRows; from += pageSize) {
    const to = Math.min(from + pageSize - 1, maxRows - 1);
    const { data, error } = await createPagedQuery(from, to);
    if (error) {
      return { data: rows, error };
    }
    if (!Array.isArray(data) || data.length === 0) {
      break;
    }
    rows.push(...data);
    if (data.length < pageSize) {
      break;
    }
  }

  return { data: rows, error: null };
}
