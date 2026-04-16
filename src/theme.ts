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
  fire: "#FF6B35",
  water: "#2196F3",
  grass: "#4CAF50",
  electric: "#FFC107",
  psychic: "#E91E63",
  ice: "#00BCD4",
  dragon: "#5C35CC",
  dark: "#37474F",
  fairy: "#EC407A",
  fighting: "#D32F2F",
  flying: "#5C6BC0",
  poison: "#9C27B0",
  ground: "#FF8F00",
  rock: "#8D6E63",
  bug: "#7CB342",
  ghost: "#4527A0",
  steel: "#546E7A",
  normal: "#78909C",
  all: "#EF5350",
};

// Enhanced gradient colors for premium cards
export const TypeGradients: Record<string, [string, string]> = {
  fire: ["#FF6B35", "#FF8F4D"],
  water: ["#2196F3", "#42A5F5"],
  grass: ["#4CAF50", "#66BB6A"],
  electric: ["#FFC107", "#FFD54F"],
  psychic: ["#E91E63", "#EC407A"],
  ice: ["#00BCD4", "#26C6DA"],
  dragon: ["#5C35CC", "#7E57C2"],
  dark: ["#37474F", "#546E7A"],
  fairy: ["#EC407A", "#EF5350"],
  fighting: ["#D32F2F", "#FF5252"],
  flying: ["#5C6BC0", "#7986CB"],
  poison: ["#9C27B0", "#AB47BC"],
  ground: ["#FF8F00", "#FFA726"],
  rock: ["#8D6E63", "#A1887F"],
  bug: ["#7CB342", "#9CCC65"],
  ghost: ["#4527A0", "#5E35B1"],
  steel: ["#546E7A", "#78909C"],
  normal: ["#78909C", "#90A4AE"],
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
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  light: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  strong: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.14,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  premium: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
};
