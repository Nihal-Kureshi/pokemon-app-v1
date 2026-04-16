import React, { useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Animated,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/Pokemon";
import { useGetTypesQuery } from "../api/pokemonApi";
import { useFilter } from "../context/FilterContext";
import { Colors, TypeColors, Spacing, Radius, Typography } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Filter">;

const ALL_OPTION = { name: "all", url: "" };

// Representative Pokémon ID for each type
const TYPE_POKEMON_ID: Record<string, string> = {
  all: "25", // Pikachu
  fire: "6", // Charizard
  water: "9", // Blastoise
  grass: "3", // Venusaur
  electric: "135", // Jolteon
  psychic: "150", // Mewtwo
  ice: "131", // Lapras
  dragon: "149", // Dragonite
  dark: "197", // Umbreon
  fairy: "35", // Clefairy
  fighting: "448", // Lucario
  flying: "16", // Pidgey
  poison: "29", // Nidoran♀
  ground: "28", // Sandslash
  rock: "74", // Geodude
  bug: "12", // Butterfree
  ghost: "94", // Gengar
  steel: "208", // Steelix
  normal: "143", // Snorlax
};

function getSpriteUrl(id: string): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

function AnimatedChip({
  name,
  isActive,
  onPress,
}: {
  name: string;
  isActive: boolean;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const typeColor = TypeColors[name] ?? Colors.primary;
  const pokeId = TYPE_POKEMON_ID[name] ?? "132";
  const spriteUri = getSpriteUrl(pokeId);

  const handlePress = () => {
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 0.88,
        useNativeDriver: true,
        speed: 50,
        bounciness: 0,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 20,
        bounciness: 6,
      }),
    ]).start();
    onPress();
  };

  return (
    <Animated.View style={[styles.chipWrap, { transform: [{ scale }] }]}>
      <TouchableOpacity
        style={[
          styles.chip,
          isActive
            ? {
                backgroundColor: typeColor + "22",
                borderColor: typeColor,
                borderWidth: 2,
              }
            : styles.chipInactive,
        ]}
        onPress={handlePress}
        activeOpacity={0.85}
      >
        <Image
          source={{ uri: spriteUri }}
          style={styles.chipSprite}
          resizeMode="contain"
        />
        <Text style={[styles.chipText, isActive && { color: typeColor }]}>
          {name === "all" ? "All" : name}
        </Text>
        {isActive && (
          <View
            style={[styles.chipActiveDot, { backgroundColor: typeColor }]}
          />
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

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
    <View style={styles.sheet}>
      {/* Drag handle */}
      <View style={styles.handle} />

      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Filter by Type</Text>
        {selected !== "all" && (
          <TouchableOpacity
            onPress={() => setSelected("all")}
            style={styles.clearBtn}
            activeOpacity={0.7}
          >
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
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
        <TouchableOpacity
          style={styles.applyBtn}
          onPress={handleApply}
          activeOpacity={0.85}
        >
          <Text style={styles.applyText}>
            {selected === "all" ? "Show All Pokémon" : `Apply · ${selected}`}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    flex: 1,
    backgroundColor: Colors.surface,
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
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  title: { ...Typography.title, color: Colors.textPrimary },
  clearBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    backgroundColor: Colors.background,
  },
  clearText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: "700",
  },

  loader: { marginTop: 40 },
  error: { textAlign: "center", color: Colors.primary, marginTop: Spacing.xl },

  grid: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.xl },

  chipWrap: { flex: 1, padding: Spacing.xs },
  chip: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
  },
  chipInactive: {
    backgroundColor: Colors.background,
    borderColor: Colors.border,
  },
  chipSprite: {
    width: 56,
    height: 56,
  },
  chipActiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 2,
  },
  chipText: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "capitalize",
    color: Colors.textSecondary,
    marginTop: 2,
    letterSpacing: 0.2,
  },

  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  applyBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg - 2,
    alignItems: "center",
    shadowColor: Colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  applyText: {
    ...Typography.subtitle,
    color: Colors.surface,
    textTransform: "capitalize",
  },
});
