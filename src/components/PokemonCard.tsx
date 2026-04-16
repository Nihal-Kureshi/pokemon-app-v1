import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import { PokemonListItem, PokemonDetail } from "../types/Pokemon";
import { Colors, TypeColors, Radius, Shadow, Spacing } from "../theme";
import TypeBadge from "./TypeBadge";

interface Props {
  item: PokemonListItem;
  isGrid: boolean;
  onPress: () => void;
  index?: number;
  pokemonDetail?: PokemonDetail | null;
}

function getIdFromUrl(url: string): string {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
}

function getSpriteUrl(id: string): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

const PALETTE = Object.values(TypeColors);
function getCardBg(id: string): string {
  return PALETTE[parseInt(id, 10) % PALETTE.length] + "18";
}
function getAccentColor(id: string): string {
  return PALETTE[parseInt(id, 10) % PALETTE.length];
}

function getGradientStart(id: string): string {
  return PALETTE[parseInt(id, 10) % PALETTE.length] + "DD";
}

export default function PokemonCard({
  item,
  isGrid,
  onPress,
  index = 0,
  pokemonDetail,
}: Props) {
  const id = getIdFromUrl(item.url);
  const sprite = getSpriteUrl(id);
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 320,
        delay: Math.min(index * 40, 400),
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        delay: Math.min(index * 40, 400),
        useNativeDriver: true,
        tension: 80,
        friction: 10,
      }),
    ]).start();
  }, []);

  const onPressIn = () =>
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 40,
      bounciness: 0,
    }).start();
  const onPressOut = () =>
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 4,
    }).start();

  const cardBg = getCardBg(id);
  const accent = getAccentColor(id);
  const types = pokemonDetail?.types || [];

  return (
    <Animated.View
      style={[
        isGrid ? styles.gridWrapper : styles.listWrapper,
        { opacity, transform: [{ translateY }, { scale }] },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={1}
        style={styles.touchable}
      >
        <View
          style={[
            styles.card,
            isGrid ? styles.cardGrid : styles.cardList,
            { backgroundColor: cardBg },
          ]}
        >
          {/* Accent dot decoration */}
          {isGrid && (
            <View
              style={[styles.accentCircle, { backgroundColor: accent + "20" }]}
            />
          )}

          <Image
            source={{ uri: sprite }}
            style={isGrid ? styles.imageGrid : styles.imageList}
            resizeMode="contain"
            fadeDuration={200}
          />

          <View style={isGrid ? styles.infoGrid : styles.infoList}>
            <Text style={styles.idText}>#{id.padStart(3, "0")}</Text>
            <Text style={styles.nameText} numberOfLines={1}>
              {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
            </Text>

            {/* Type Badges for Grid */}
            {isGrid && types.length > 0 && (
              <View style={styles.typeContainer}>
                {types.map((typeObj) => (
                  <TypeBadge
                    key={typeObj.type.name}
                    type={typeObj.type.name}
                    size="sm"
                  />
                ))}
              </View>
            )}
          </View>

          {/* List mode arrow */}
          {!isGrid && <Text style={[styles.arrow, { color: accent }]}>›</Text>}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  gridWrapper: { flex: 1, padding: Spacing.xs },
  listWrapper: { marginHorizontal: Spacing.lg, marginVertical: Spacing.xs },
  touchable: { borderRadius: Radius.lg },

  card: {
    borderRadius: Radius.lg,
    overflow: "hidden",
    ...Shadow.card,
    backgroundColor: Colors.surface,
  },
  cardGrid: {
    alignItems: "center",
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    paddingHorizontal: Spacing.sm,
    minHeight: 148,
  },
  cardList: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },

  accentCircle: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    top: -20,
    right: -20,
  },

  imageGrid: { width: 96, height: 96, zIndex: 1 },
  imageList: { width: 72, height: 72, marginRight: Spacing.md },

  infoGrid: { alignItems: "center", marginTop: Spacing.xs, zIndex: 1 },
  infoList: { flex: 1 },

  idText: {
    fontSize: 10,
    fontWeight: "700",
    color: Colors.textMuted,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  nameText: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.textPrimary,
    textTransform: "capitalize",
    marginTop: 2,
    letterSpacing: 0.1,
  },
  typeContainer: {
    flexDirection: "row",
    gap: Spacing.xs + 2,
    marginTop: Spacing.sm,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  arrow: {
    fontSize: 24,
    fontWeight: "300",
    marginLeft: Spacing.sm,
    opacity: 0.6,
  },
});
