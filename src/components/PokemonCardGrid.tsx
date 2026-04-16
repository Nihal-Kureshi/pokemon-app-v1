import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ActivityIndicator,
} from "react-native";
import { PokemonListItem, PokemonDetail } from "../types/Pokemon";
import {
  Colors,
  TypeColors,
  Radius,
  Shadow,
  Spacing,
  Typography,
} from "../theme";
import TypeBadge from "./TypeBadge";

interface Props {
  item: PokemonListItem;
  onPress: () => void;
  index?: number;
  pokemonDetail?: PokemonDetail | null;
  isLoading?: boolean;
}

function getIdFromUrl(url: string): string {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
}

function getSpriteUrl(id: string): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

const PALETTE = Object.values(TypeColors);
function getGradientColors(id: string): [string, string] {
  const baseColor = PALETTE[parseInt(id, 10) % PALETTE.length];
  return [baseColor + "CC", baseColor + "77"];
}

export default function PokemonCardGrid({
  item,
  onPress,
  index = 0,
  pokemonDetail,
  isLoading = false,
}: Props) {
  const id = getIdFromUrl(item.url);
  const sprite = getSpriteUrl(id);
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  const [gradStart, gradEnd] = getGradientColors(id);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 340,
        delay: Math.min(index * 45, 400),
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        delay: Math.min(index * 45, 400),
        useNativeDriver: true,
        tension: 80,
        friction: 10,
      }),
    ]).start();
  }, []);

  const onPressIn = () =>
    Animated.spring(scale, {
      toValue: 0.94,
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

  const types = pokemonDetail?.types || [];
  const primaryType = types.length > 0 ? types[0].type.name : "normal";

  return (
    <Animated.View
      style={[
        styles.wrapper,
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
            {
              backgroundColor: gradStart,
              borderColor: TypeColors[primaryType] || Colors.border,
            },
          ]}
        >
          {/* Background Gradient Effect */}
          <View style={styles.gradientBg} />

          {/* Top Image Section */}
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: sprite }}
              style={styles.image}
              resizeMode="contain"
              fadeDuration={200}
            />
          </View>

          {/* Gloss Overlay */}
          <View style={styles.glossOverlay} />

          {/* Bottom Content */}
          <View style={styles.contentBox}>
            <Text style={styles.idText}>#{id.padStart(3, "0")}</Text>

            <Text style={styles.nameText} numberOfLines={1}>
              {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
            </Text>

            {/* Types */}
            <View style={styles.typeContainer}>
              {isLoading ? (
                <ActivityIndicator size="small" color={Colors.textPrimary} />
              ) : types.length > 0 ? (
                types.map((typeObj) => (
                  <TypeBadge
                    key={typeObj.type.name}
                    type={typeObj.type.name}
                    size="sm"
                  />
                ))
              ) : null}
            </View>
          </View>

          {/* Corner Accent */}
          <View
            style={[
              styles.cornerAccent,
              { backgroundColor: TypeColors[primaryType] || Colors.textMuted },
            ]}
          />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    margin: Spacing.sm,
  },
  touchable: {
    borderRadius: Radius.xl,
    flex: 1,
  },
  card: {
    flex: 1,
    borderRadius: Radius.xl,
    overflow: "hidden",
    ...Shadow.card,
    borderWidth: 1.5,
    borderColor: Colors.border,
    minHeight: 220,
  },
  gradientBg: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
  },
  imageWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: Spacing.md,
    zIndex: 2,
  },
  image: {
    width: 120,
    height: 120,
  },
  glossOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "40%",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    zIndex: 1,
  },
  contentBox: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    backgroundColor: "rgba(255,255,255,0.92)",
    zIndex: 3,
  },
  idText: {
    fontSize: 10,
    fontWeight: "700",
    color: Colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: Spacing.xs - 2,
  },
  nameText: {
    fontSize: 16,
    fontWeight: "800",
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    letterSpacing: -0.3,
  },
  typeContainer: {
    flexDirection: "row",
    gap: Spacing.xs + 1,
    flexWrap: "wrap",
  },
  cornerAccent: {
    position: "absolute",
    top: Spacing.xs,
    right: Spacing.xs,
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.8,
    zIndex: 5,
  },
});
