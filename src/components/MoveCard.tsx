import React from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { useGetMoveDetailQuery } from "../api/pokemonApi";
import { PokemonMove } from "../types/Pokemon";
import { Colors, TypeColors, Spacing, Radius, Typography } from "../theme";

interface Props {
  move: PokemonMove;
}

export default function MoveCard({ move }: Props) {
  const { data, isFetching } = useGetMoveDetailQuery(move.move.url);

  const typeColor = data ? (TypeColors[data.type.name] ?? Colors.textMuted) : Colors.border;

  return (
    <View style={[styles.card, { borderLeftColor: typeColor }]}>
      {isFetching ? (
        <ActivityIndicator size="small" color={Colors.textMuted} />
      ) : (
        <>
          <View style={styles.top}>
            <Text style={styles.name}>{move.move.name.replace(/-/g, " ")}</Text>
            {data && (
              <View style={[styles.typeBadge, { backgroundColor: typeColor + "22", borderColor: typeColor }]}>
                <Text style={[styles.typeText, { color: typeColor }]}>{data.type.name}</Text>
              </View>
            )}
          </View>
          {data && (
            <View style={styles.stats}>
              <Stat label="PWR" value={data.power ?? "—"} />
              <Stat label="PP" value={data.pp ?? "—"} />
              <View style={[styles.classBadge, { backgroundColor: typeColor + "15" }]}>
                <Text style={[styles.classText, { color: typeColor }]}>{data.damage_class.name}</Text>
              </View>
            </View>
          )}
        </>
      )}
    </View>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderLeftWidth: 3,
    marginBottom: Spacing.sm,
    minHeight: 56,
    justifyContent: "center",
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.xs,
  },
  name: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.textPrimary,
    textTransform: "capitalize",
    flex: 1,
  },
  typeBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.full,
    borderWidth: 1,
    marginLeft: Spacing.sm,
  },
  typeText: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  stats: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  stat: { flexDirection: "row", gap: 4, alignItems: "center" },
  statLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: Colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  classBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.full,
    marginLeft: "auto",
  },
  classText: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "capitalize",
  },
});
