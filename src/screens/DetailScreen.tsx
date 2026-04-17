import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  useWindowDimensions,
  Animated,
  TouchableOpacity,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { RootStackParamList } from "../types/Pokemon";
import { useGetPokemonDetailQuery } from "../api/pokemonApi";
import {
  Colors,
  TypeColors,
  Spacing,
  Radius,
  Shadow,
  Typography,
  TypeGradients,
} from "../theme";
import EvolutionChainSection from "../components/EvolutionChainSection";
import { rgba } from "../utils/color";
import { LinearGradient } from "expo-linear-gradient";
import SectionHeader from "../components/DetailScreen/SectionHeader";
import AnimatedStatRow from "../components/DetailScreen/AnimatedStatRow";
import TypeBadge from "../components/TypeBadge";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

export default function DetailScreen({ route, navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const { name } = route.params;
  const { data, isFetching, isError } = useGetPokemonDetailQuery(name);
  const heroScale = useRef(new Animated.Value(0.85)).current;
  const heroOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!data) return;
    Animated.parallel([
      Animated.spring(heroScale, {
        toValue: 1,
        useNativeDriver: true,
        tension: 60,
        friction: 8,
      }),
      Animated.timing(heroOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [data]);

  if (isFetching) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (isError || !data) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorEmoji}>⚠️</Text>
        <Text style={styles.errorText}>Failed to load Pokémon details.</Text>
      </View>
    );
  }

  const primaryType = data.types[0]?.type.name ?? "normal";
  const primaryColor = TypeColors[primaryType] ?? Colors.textMuted;
  const gradient = TypeGradients[primaryType] ?? TypeGradients.normal;
  const heroSprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png`;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0.05, y: 0.0 }}
        end={{ x: 0.95, y: 1.0 }}
        style={[
          styles.hero,
          {
            width: screenWidth,
            paddingTop: insets.top + Spacing.xl,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.backButton, { top: insets.top + Spacing.md }]}
        >
          <Ionicons
            name="chevron-back"
            size={24}
            color={Colors.textSecondary}
          />
        </TouchableOpacity>
        <View
          style={[
            styles.heroBubble,
            styles.heroBubbleLg,
            { backgroundColor: rgba("#FFFFFF", 0.2) },
          ]}
        />
        <View
          style={[
            styles.heroBubble,
            styles.heroBubbleSm,
            { backgroundColor: rgba("#FFFFFF", 0.2) },
          ]}
        />
        <Text style={styles.heroName}>
          {data.name.charAt(0).toUpperCase() + data.name.slice(1)}
        </Text>
        <Animated.Image
          source={{ uri: heroSprite }}
          style={[
            styles.heroImage,
            { opacity: heroOpacity, transform: [{ scale: heroScale }] },
          ]}
          resizeMode="contain"
          fadeDuration={0}
        />
      </LinearGradient>

      <View style={styles.body}>
        <View style={styles.typesRow}>
          {data.types.map((t) => (
            <TypeBadge type={t.type.name} />
          ))}
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoBox}>
            <Text style={styles.infoValue}>
              {(data.height / 10).toFixed(1)} m
            </Text>
            <Text style={styles.infoLabel}>Height</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoBox}>
            <Text style={styles.infoValue}>
              {(data.weight / 10).toFixed(1)} kg
            </Text>
            <Text style={styles.infoLabel}>Weight</Text>
          </View>
        </View>

        <SectionHeader title="Evolution" accent={primaryColor} />
        <View style={styles.evoCard}>
          <EvolutionChainSection
            speciesUrl={data.species.url}
            onPressPokemon={(pokeName) =>
              navigation.replace("Detail", { name: pokeName })
            }
          />
        </View>

        <SectionHeader title="Abilities" accent={primaryColor} />
        <View style={styles.abilitiesCard}>
          {data.abilities.map((ability) => (
            <View key={ability.ability.name} style={styles.abilityRow}>
              <Text style={styles.abilityName}>
                {ability.ability.name.replace(/-/g, " ").toUpperCase()}
              </Text>
              {ability.is_hidden && (
                <View style={styles.hiddenBadge}>
                  <Text style={styles.hiddenBadgeText}>Hidden</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        <SectionHeader title="Base Stats" accent={primaryColor} />
        <View style={styles.statsCard}>
          {data.stats.map((s, i) => (
            <AnimatedStatRow key={s.stat.name} stat={s} delay={i * 80} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { paddingBottom: 48 },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  errorEmoji: { fontSize: 40, marginBottom: Spacing.sm },
  errorText: { ...Typography.body, color: Colors.primary },

  hero: {
    paddingBottom: 64,
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: Spacing.lg,
    zIndex: 10,
    width: 36,
    height: 36,
    borderRadius: Radius.full,
    backgroundColor: "#F8FAFD",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#E6E9F0",
    shadowColor: Colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  heroBubble: { position: "absolute", borderRadius: 999 },
  heroBubbleLg: { width: 220, height: 220, bottom: -60, right: -40 },
  heroBubbleSm: { width: 120, height: 120, top: -20, left: -20 },
  heroId: { ...Typography.micro, color: Colors.textSecondary, marginBottom: 4 },
  heroName: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: Spacing.md,
    letterSpacing: -0.3,
  },
  heroImage: { width: 240, height: 240, zIndex: 1 },

  body: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    marginTop: -32,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    ...Shadow.strong,
  },

  typesRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  badge: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    ...Shadow.light,
  },
  badgeText: {
    color: Colors.surface,
    fontWeight: "700",
    fontSize: 13,
    textTransform: "capitalize",
    letterSpacing: 0.3,
  },

  infoCard: {
    flexDirection: "row",
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  infoBox: { flex: 1, alignItems: "center" },
  infoValue: { ...Typography.subtitle, color: Colors.textPrimary },
  infoLabel: { ...Typography.caption, color: Colors.textMuted, marginTop: 3 },
  infoDivider: { width: 1, height: 36, backgroundColor: Colors.border },

  evoCard: {
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },

  abilitiesCard: {
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  abilityRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  abilityName: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontWeight: "600",
    flex: 1,
  },
  hiddenBadge: {
    backgroundColor: Colors.primary + "15",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  hiddenBadgeText: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: "700",
  },

  statsCard: {
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },

  movesCard: {
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.xl,
  },
});
