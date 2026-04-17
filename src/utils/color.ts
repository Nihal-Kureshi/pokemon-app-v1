export function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const raw = hex.replace("#", "").trim();
  if (![3, 6].includes(raw.length)) return null;
  const full = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
  const int = Number.parseInt(full, 16);
  if (Number.isNaN(int)) return null;
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 };
}

export function rgba(hex: string, alpha: number) {
  const rgb = hexToRgb(hex);
  if (!rgb) return `rgba(0,0,0,${clamp01(alpha)})`;
  return `rgba(${rgb.r},${rgb.g},${rgb.b},${clamp01(alpha)})`;
}

export function darkenHex(hex: string, amount: number) {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const a = clamp01(amount);
  const r = Math.round(rgb.r * (1 - a));
  const g = Math.round(rgb.g * (1 - a));
  const b = Math.round(rgb.b * (1 - a));
  const toHex = (n: number) => n.toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

