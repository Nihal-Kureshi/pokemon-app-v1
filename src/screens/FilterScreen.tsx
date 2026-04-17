import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/Pokemon";
import { useGetTypesQuery } from "../api/pokemonApi";
import { useFilter } from "../context/FilterContext";
import { Colors, Spacing, Radius, Typography } from "../theme";
import AnimatedChip from "../components/FilterScreen/AnimatedChip";

type Props = NativeStackScreenProps<RootStackParamList, "Filter">;

const ALL_OPTION = { name: "all", url: "" };

export default function FilterScreen({ navigation }: Props) {
  const { selectedType, setSelectedType } = useFilter();
  const [selected, setSelected] = useState(selectedType);
  const { data, isFetching, isError } = useGetTypesQuery();

  const types = data ? [ALL_OPTION, ...data.results] : [ALL_OPTION];

  const handleApply = () => {
    setSelectedType(selected);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Filter by Type</Text>
            <Text style={styles.subtitle}>
              Select one type to refine your feed
            </Text>
          </View>
          <View style={styles.headerActions}>
            {selected !== "all" && (
              <TouchableOpacity
                onPress={() => setSelected("all")}
                style={styles.clearBtn}
                activeOpacity={0.8}
              >
                <Ionicons name="refresh" size={14} color={Colors.primary} />
                <Text style={styles.clearText}>Reset</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.closeBtn}
              activeOpacity={0.8}
            >
              <Ionicons name="close" size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        {isError && <Text style={styles.error}>Failed to load types.</Text>}

        {isFetching ? (
          <ActivityIndicator
            size="large"
            color={Colors.primary}
            style={styles.loader}
          />
        ) : (
          <FlatList
            data={types}
            keyExtractor={(item) => item.name}
            numColumns={3}
            contentContainerStyle={styles.grid}
            columnWrapperStyle={styles.gridRow}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <AnimatedChip
                name={item.name}
                isActive={selected === item.name}
                onPress={() => setSelected(item.name)}
              />
            )}
          />
        )}

        <View style={styles.footer}>
          <LinearGradient
            colors={["#F05A4B", "#DD3A2B"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.applyBtnGradient}
          >
            <TouchableOpacity
              style={styles.applyBtn}
              onPress={handleApply}
              activeOpacity={0.88}
            >
              <Text style={styles.applyText}>
                {selected === "all" ? "Show All Pokémon" : `Apply: ${selected}`}
              </Text>
              <Ionicons name="arrow-forward" size={16} color={Colors.surface} />
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  sheet: {
    flex: 1,
    backgroundColor: "#FBFCFE",
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    paddingTop: Spacing.sm,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: Radius.full,
    backgroundColor: Colors.border,
    alignSelf: "center",
    marginBottom: Spacing.lg,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
  },
  title: { ...Typography.title, color: Colors.textPrimary },
  subtitle: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: 4,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginTop: 2,
  },
  clearBtn: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs + 1,
    borderRadius: Radius.full,
    backgroundColor: "rgba(231, 76, 60, 0.10)",
    borderWidth: 1,
    borderColor: "rgba(231, 76, 60, 0.20)",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  clearText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: "700",
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: Radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F2F4F8",
    borderWidth: 1,
    borderColor: "#E4E8F0",
  },

  loader: { marginTop: 40 },
  error: { textAlign: "center", color: Colors.primary, marginTop: Spacing.xl },

  grid: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.xl },
  gridRow: {
    justifyContent: "space-between",
  },

  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    paddingTop: Spacing.md,
    borderTopWidth: 1.5,
    borderTopColor: "#E7EBF2",
    backgroundColor: "rgba(255,255,255,0.92)",
  },
  applyBtnGradient: {
    borderRadius: Radius.xl,
    shadowColor: Colors.shadow,
    shadowOpacity: 0.14,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  applyBtn: {
    borderRadius: Radius.xl,
    paddingVertical: Spacing.lg - 2,
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: Spacing.xs,
  },
  applyText: {
    ...Typography.subtitle,
    color: Colors.surface,
    textTransform: "capitalize",
  },
});
