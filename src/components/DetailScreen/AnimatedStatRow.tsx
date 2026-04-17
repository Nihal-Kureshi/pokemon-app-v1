import { useEffect, useRef } from "react";
import { PokemonStat } from "../../types/Pokemon";
import { Animated, StyleSheet, Text, View } from "react-native";
import { Colors, Radius, Spacing } from "../../theme";

const STAT_ABBR: Record<string, string> = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SpA",
  "special-defense": "SpD",
  speed: "SPD",
};

function statColor(value: number): string {
  if (value >= 100) return "#4CAF50";
  if (value >= 70) return "#8BC34A";
  if (value >= 50) return "#FFC107";
  return "#FF5722";
}

export default function AnimatedStatRow({
  stat,
  delay,
}: {
  stat: PokemonStat;
  delay: number;
}) {
  const pct = Math.min((stat.base_stat / 255) * 100, 100);
  const label = STAT_ABBR[stat.stat.name] ?? stat.stat.name;
  const color = statColor(stat.base_stat);
  const widthAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(widthAnim, {
        toValue: pct,
        duration: 600,
        delay: delay + 100,
        useNativeDriver: false,
      }),
    ]).start();
  }, []);

  const barWidth = widthAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <Animated.View style={[styles.statRow, { opacity: opacityAnim }]}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, { color }]}>{stat.base_stat}</Text>
      <View style={styles.barBg}>
        <Animated.View
          style={[styles.barFill, { width: barWidth, backgroundColor: color }]}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  statRow: { flexDirection: "row", alignItems: "center" },
  statLabel: {
    width: 44,
    fontSize: 11,
    fontWeight: "700",
    color: Colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  statValue: {
    width: 36,
    fontSize: 13,
    fontWeight: "700",
    textAlign: "right",
    marginRight: Spacing.sm,
  },
  barBg: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: Radius.full,
    overflow: "hidden",
  },
  barFill: { height: "100%", borderRadius: Radius.full },
});
