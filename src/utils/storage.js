const KEY = 'udp.v4.store';
const DEFAULT = { tariffs: null, usage: { elec:null, water:null, lpg:null, ln2:null } };

export function loadStore() {
  try { const raw = localStorage.getItem(KEY); return raw ? { ...DEFAULT, ...JSON.parse(raw) } : structuredClone(DEFAULT) } catch { return structuredClone(DEFAULT) }
}
export function saveStore(data) { localStorage.setItem(KEY, JSON.stringify(data)) }
export function clearStore() { localStorage.removeItem(KEY) }
