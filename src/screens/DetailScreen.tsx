import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
  Animated,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList, PokemonStat, PokemonType } from "../types/Pokemon";
import { useGetPokemonDetailQuery } from "../api/pokemonApi";
import {
  Colors,
  TypeColors,
  Spacing,
  Radius,
  Shadow,
  Typography,
} from "../theme";
import MoveCard from "../components/MoveCard";
import EvolutionChainSection from "../components/EvolutionChainSection";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

const SCREEN_WIDTH = Dimensions.get("window").width;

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

function TypeBadge({ type }: { type: PokemonType }) {
  const name = type.type.name;
  const bg = TypeColors[name] ?? Colors.textMuted;
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={styles.badgeText}>{name}</Text>
    </View>
  );
}

function AnimatedStatRow({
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

export default function DetailScreen({ route, navigation }: Props) {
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

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: name.charAt(0).toUpperCase() + name.slice(1),
      headerStyle: { backgroundColor: Colors.background },
      headerTintColor: Colors.textPrimary,
      headerShadowVisible: false,
    });
  }, [name]);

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
  const heroSprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png`;

  // Level-up moves only, sorted by level
  const levelUpMoves = data.moves
    .filter((m) =>
      m.version_group_details.some(
        (v) => v.move_learn_method.name === "level-up",
      ),
    )
    .sort((a, b) => {
      const aLv = Math.min(
        ...a.version_group_details
          .filter((v) => v.move_learn_method.name === "level-up")
          .map((v) => v.level_learned_at),
      );
      const bLv = Math.min(
        ...b.version_group_details
          .filter((v) => v.move_learn_method.name === "level-up")
          .map((v) => v.level_learned_at),
      );
      return aLv - bLv;
    })
    .slice(0, 8);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero */}
      <View style={[styles.hero, { backgroundColor: primaryColor + "28" }]}>
        <View
          style={[
            styles.heroBubble,
            styles.heroBubbleLg,
            { backgroundColor: primaryColor + "14" },
          ]}
        />
        <View
          style={[
            styles.heroBubble,
            styles.heroBubbleSm,
            { backgroundColor: primaryColor + "20" },
          ]}
        />
        <Text style={styles.heroId}>#{String(data.id).padStart(3, "0")}</Text>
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
      </View>

      {/* Body */}
      <View style={styles.body}>
        {/* Types */}
        <View style={styles.typesRow}>
          {data.types.map((t) => (
            <TypeBadge key={t.type.name} type={t} />
          ))}
        </View>

        {/* Height / Weight */}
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

        {/* Evolution Chain */}
        <SectionHeader title="Evolution" accent={primaryColor} />
        <View style={styles.evoCard}>
          <EvolutionChainSection
            speciesUrl={data.species.url}
            onPressPokemon={(pokeName) =>
              navigation.replace("Detail", { name: pokeName })
            }
          />
        </View>

        {/* Base Stats */}
        <SectionHeader title="Base Stats" accent={primaryColor} />
        <View style={styles.statsCard}>
          {data.stats.map((s, i) => (
            <AnimatedStatRow key={s.stat.name} stat={s} delay={i * 80} />
          ))}
        </View>

        {/* Level-up Moves */}
        <SectionHeader
          title="Level-up Moves"
          accent={primaryColor}
          badge={`${data.moves.length} total`}
        />
        <View style={styles.movesCard}>
          {levelUpMoves.map((m) => (
            <MoveCard key={m.move.name} move={m} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

function SectionHeader({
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
    width: SCREEN_WIDTH,
    paddingTop: Spacing.xl,
    paddingBottom: 64,
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
  },
  heroBubble: { position: "absolute", borderRadius: 999 },
  heroBubbleLg: { width: 220, height: 220, bottom: -60, right: -40 },
  heroBubbleSm: { width: 120, height: 120, top: -20, left: -20 },
  heroId: { ...Typography.micro, color: Colors.textSecondary, marginBottom: 4 },
  heroName: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    letterSpacing: -0.3,
  },
  heroImage: { width: 210, height: 210, zIndex: 1 },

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

  evoCard: {
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },

  statsCard: {
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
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

  movesCard: {
    backgroundColor: Colors.background,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.xl,
  },
});
