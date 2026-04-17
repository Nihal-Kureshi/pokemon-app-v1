import { StyleSheet, Text, View } from "react-native";
import { Colors, Spacing, Typography } from "../../theme";

export default function SectionHeader({
  title,
  accent,
  badge,
}: {
  title: string;
  accent: string;
  badge?: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={[styles.sectionAccent, { backgroundColor: accent }]} />
      <Text style={styles.sectionTitle}>{title}</Text>
      {badge && <Text style={styles.sectionBadge}>{badge}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  sectionAccent: { width: 4, height: 18, borderRadius: 2 },
  sectionTitle: { ...Typography.subtitle, color: Colors.textPrimary },
  sectionBadge: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginLeft: "auto" as any,
  },
});
