export async function asJson<T>(res: Response): Promise<T> {
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('application/json')) {
    // intenta parsear de todos modos; si falla, lanza error genérico
    try { return await res.json(); }
    catch { throw new Error('Respuesta no es JSON'); }
  }
  return res.json() as Promise<T>;
}
