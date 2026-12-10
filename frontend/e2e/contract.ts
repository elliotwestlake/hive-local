// Checks the screenshot harness's fake replies against contract.json: the shapes of the real
// backend's replies, recorded by tests/e2e/test_panel_contract_e2e.py.

export type Shape = { type: string[]; keys?: Record<string, Shape>; required?: string[]; items?: Shape };
export type Contract = Record<string, Shape>;

const kind = (v: unknown): string =>
  v === null || v === undefined ? "null" : Array.isArray(v) ? "array" : typeof v === "object" ? "object" : typeof v;

// The harness's receivers are e1, e2…; the contract has their entry ids as "<entry_id>".
const ENTRY = "<entry_id>";
const keyIn = (shape: Shape, key: string): string | undefined =>
  shape.keys?.[key] ? key : /^e\d+$/.test(key) && shape.keys?.[ENTRY] ? ENTRY : undefined;

/** Where `value` doesn't match `shape`, as "path: what's wrong". */
export function mismatches(shape: Shape, value: unknown, path: string, out = new Set<string>()): Set<string> {
  const t = kind(value);
  // Null: a value the sample leaves out. Only-null in the contract: never seen set, so unknown.
  if (t === "null" || (shape.type.length === 1 && shape.type[0] === "null")) return out;
  if (!shape.type.includes(t)) {
    out.add(`${path}: ${t}, but the backend sends ${shape.type.join(" | ")}`);
    return out;
  }
  if (t === "object" && shape.keys) {
    const obj = value as Record<string, unknown>;
    for (const [k, v] of Object.entries(obj)) {
      const key = keyIn(shape, k);
      if (!key) out.add(`${path}.${k}: the backend never sends it`);
      else mismatches(shape.keys[key], v, `${path}.${key}`, out);
    }
    const given = new Set(Object.keys(obj).map((k) => keyIn(shape, k)));
    for (const k of shape.required ?? []) if (!given.has(k)) out.add(`${path}.${k}: missing, the backend always sends it`);
  }
  if (t === "array" && shape.items) for (const item of value as unknown[]) mismatches(shape.items, item, `${path}[]`, out);
  return out;
}
