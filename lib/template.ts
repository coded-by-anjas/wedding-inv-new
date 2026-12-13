/** Ganti token {{a.b.0.c}} dengan nilai dari config. */
export function resolvePath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((o, k) => (o == null ? undefined : (o as Record<string, unknown>)[k]), obj);
}

export function fill(text: string, data: unknown): string {
  return text.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, p: string) => {
    const v = resolvePath(data, p);
    return v == null ? "" : String(v);
  });
}
