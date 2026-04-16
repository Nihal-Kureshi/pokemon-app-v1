import React from "react";
import { Text, StyleSheet, View } from "react-native";
import { Colors, TypeColors, Radius, Spacing, Typography } from "../theme";

interface Props {
  type: string;
  size?: "sm" | "md" | "lg";
}

export default function TypeBadge({ type, size = "md" }: Props) {
  const bgColor = TypeColors[type.toLowerCase()] || Colors.textMuted;
  const isDark = ["dark", "poison", "ghost", "fighting"].includes(
    type.toLowerCase(),
  );

  return (
    <View
      style={[
        styles.badge,
        styles[`badge${size.toUpperCase()}`],
        { backgroundColor: bgColor },
      ]}
    >
      <Text
        style={[
          styles.text,
          styles[`text${size.toUpperCase()}`],
          { color: isDark ? "#FFFFFF" : "#FFFFFF" },
        ]}
      >
        {type.charAt(0).toUpperCase() + type.slice(1)}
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
