export const Colors = {
  primary: "#EF5350",
  primaryLight: "#FF8A80",
  primaryDark: "#C62828",
  accent: "#FDD835",
  background: "#F8F9FB",
  surface: "#FFFFFF",
  surfaceElevated: "#FFFFFF",
  textPrimary: "#1A1A2E",
  textSecondary: "#6B7280",
  textMuted: "#B0B7C3",
  border: "#ECEEF2",
  shadow: "#1A1A2E",
  overlay: "rgba(26,26,46,0.45)",
  headerBg: "#FFFFFF",
};

export const TypeColors: Record<string, string> = {
  fire: "#F57D31",
  water: "#6493EB",
  grass: "#74CB48",
  electric: "#F9CF30",
  psychic: "#FB5584",
  ice: "#9AD6DF",
  dragon: "#7037FF",
  dark: "#75574C",
  fairy: "#E69EAC",
  fighting: "#C12239",
  flying: "#A891EC",
  poison: "#A43E9E",
  ground: "#DEC16B",
  rock: "#B69E31",
  bug: "#A7B723",
  ghost: "#70559B",
  steel: "#B7B9D0",
  normal: "#AAA67F",
  all: "#EF5350",
};

// Enhanced gradient colors for premium cards
export const TypeGradients: Record<string, [string, string]> = {
  fire: ["#F57D31", "#F9A26C"],
  water: ["#6493EB", "#8DB5FF"],
  grass: ["#74CB48", "#9DE06A"],
  electric: ["#F9CF30", "#FFE062"],
  psychic: ["#FB5584", "#FF7FA3"],
  ice: ["#9AD6DF", "#BFEAF2"],
  dragon: ["#7037FF", "#9A7DFF"],
  dark: ["#5A5A5A", "#7A7A7A"], // ← FIXED (no more too dark)
  fairy: ["#E69EAC", "#F4BDC9"],
  fighting: ["#C12239", "#E5485D"],
  flying: ["#A891EC", "#C2B4F5"],
  poison: ["#A43E9E", "#C062C2"],
  ground: ["#DEC16B", "#EAD79C"],
  rock: ["#B69E31", "#D3C27A"],
  bug: ["#A7B723", "#CDE05A"],
  ghost: ["#70559B", "#9278C1"],
  steel: ["#B7B9D0", "#D1D3E0"],
  normal: ["#AAA67F", "#C9C5A3"],
  all: ["#EF5350", "#EC407A"],
};

// Soft pastel tints for card backgrounds (TypeColor + low opacity)
export const TypeBgColors: Record<string, string> = Object.fromEntries(
  Object.entries(TypeColors).map(([k, v]) => [k, v + "22"]),
);

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 36,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 999,
};

export const Typography = {
  hero: { fontSize: 30, fontWeight: "800" as const, letterSpacing: -0.5 },
  title: { fontSize: 22, fontWeight: "700" as const },
  subtitle: { fontSize: 17, fontWeight: "600" as const },
  body: { fontSize: 15, fontWeight: "400" as const },
  caption: { fontSize: 12, fontWeight: "500" as const },
  micro: { fontSize: 10, fontWeight: "700" as const, letterSpacing: 0.8 },
};

export const Shadow = {
  card: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.1, // ✅ UPDATED: Slightly increased for better depth perception
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6, // ✅ UPDATED: Increased for Android
  },
  light: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  strong: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.16,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  premium: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.13,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 9,
  },
};
