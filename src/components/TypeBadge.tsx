import React from "react";
import { Text, StyleSheet, View } from "react-native";
import { Colors, TypeColors, Radius, Spacing } from "../theme";
import { darkenHex, rgba } from "../utils/color";

interface Props {
  type: string;
  size?: "sm" | "md" | "lg";
  tone?: "solid" | "overlay";
}

export default function TypeBadge({ type, size = "md", tone = "solid" }: Props) {
  const base = TypeColors[type.toLowerCase()] || Colors.textMuted;
  const bgColor =
    tone === "overlay" ? rgba(darkenHex(base, 0.12), 0.34) : darkenHex(base, 0.12);
  const badgeSizeStyle =
    size === "sm" ? styles.badgeSM : size === "lg" ? styles.badgeLG : styles.badgeMD;
  const textSizeStyle =
    size === "sm" ? styles.textSM : size === "lg" ? styles.textLG : styles.textMD;

  return (
    <View
      style={[
        styles.badge,
        badgeSizeStyle,
        { backgroundColor: bgColor },
      ]}
    >
      <Text
        style={[
          styles.text,
          textSizeStyle,
          { color: Colors.surface },
        ]}
      >
        {type.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeSM: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs - 1,
  },
  badgeMD: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 1,
  },
  badgeLG: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  text: {
    fontWeight: "700",
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
  textSM: {
    fontSize: 9,
  },
  textMD: {
    fontSize: 11,
  },
  textLG: {
    fontSize: 12,
  },
});
