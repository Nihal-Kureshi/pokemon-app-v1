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
import { LinearGradient } from "expo-linear-gradient";
import { PokemonListItem, PokemonDetail } from "../types/Pokemon";
import {
  Colors,
  TypeColors,
  TypeGradients,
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

function getGradientColorsByType(type: string): [string, string] {
  return TypeGradients[type] || TypeGradients.normal;
}

export default function PokemonCardList({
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
  const translateX = useRef(new Animated.Value(-32)).current;

  const types = pokemonDetail?.types || [];
  const primaryType = types.length > 0 ? types[0].type.name : "normal";
  const [gradStart, gradEnd] = getGradientColorsByType(primaryType);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 360,
        delay: Math.min(index * 50, 400),
        useNativeDriver: true,
      }),
      Animated.spring(translateX, {
        toValue: 0,
        delay: Math.min(index * 50, 400),
        useNativeDriver: true,
        tension: 70,
        friction: 8,
      }),
    ]).start();
  }, []);

  const onPressIn = () =>
    Animated.spring(scale, {
      toValue: 0.97,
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

  return (
    <Animated.View
      style={[
        styles.wrapper,
        { opacity, transform: [{ translateX }, { scale }] },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={1}
        style={styles.touchable}
      >
        <LinearGradient
          colors={[gradStart, gradEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.gradientBase]}
        >
          {/* Card Container */}
          <View style={styles.card}>
            {/* Highlight Circle (Top-Right) */}
            <View style={styles.highlightCircle} />

            {/* Soft Gradient Overlay (Left to Right) */}
            <View style={styles.gradientOverlay} />

            {/* Text Overlay Strip (for contrast) */}
            <View style={styles.textOverlayStrip} />

            {/* Left Content */}
            <View style={styles.leftContent}>
              <Text style={styles.idText}>#{id.padStart(3, "0")}</Text>
              <Text style={styles.nameText} numberOfLines={1}>
                {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
              </Text>

              {/* Type Badges */}
              <View style={styles.typeContainer}>
                {isLoading ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  types.map((typeObj) => (
                    <TypeBadge
                      key={typeObj.type.name}
                      type={typeObj.type.name}
                      size="sm"
                    />
                  ))
                )}
              </View>
            </View>

            {/* Right Content - Image with Shadow */}
            <View style={styles.imageContainer}>
              {/* Image Shadow */}
              <View style={styles.imageShadow} />

              <Image
                source={{ uri: sprite }}
                style={styles.image}
                resizeMode="contain"
                fadeDuration={200}
              />
            </View>

            {/* Soft Gloss Overlay */}
            <View style={styles.glossOverlay} />

            {/* Premium Border Accent */}
            <View style={[styles.borderAccent, { backgroundColor: gradEnd }]} />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.sm + 2,
  },
  touchable: {
    borderRadius: Radius.xl + 4,
  },
  gradientBase: {
    borderRadius: Radius.xl + 4,
    overflow: "hidden",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: Radius.xl + 4,
    overflow: "hidden",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    minHeight: 125,
    ...Shadow.premium,
  },

  /* ─── HIGHLIGHTS & VISUAL EFFECTS ─── */

  highlightCircle: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    top: -50,
    right: -40,
    zIndex: 1,
  },

  gradientOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.08)",
    zIndex: 1,
  },

  textOverlayStrip: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    width: "55%",
    backgroundColor: "rgba(0, 0, 0, 0.12)",
    borderTopLeftRadius: Radius.xl + 4,
    borderBottomLeftRadius: Radius.xl + 4,
    zIndex: 1,
  },

  glossOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "40%",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderTopLeftRadius: Radius.xl + 4,
    borderTopRightRadius: Radius.xl + 4,
    zIndex: 2,
  },

  borderAccent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    opacity: 0.4,
    zIndex: 3,
  },

  /* ─── LEFT CONTENT ─── */

  leftContent: {
    flex: 1,
    justifyContent: "space-between",
    zIndex: 3,
    paddingRight: Spacing.md,
  },

  idText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
    opacity: 0.75,
    letterSpacing: 1.2,
    marginBottom: Spacing.xs,
  },

  nameText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: Spacing.sm + 2,
    letterSpacing: -0.5,
  },

  typeContainer: {
    flexDirection: "row",
    gap: Spacing.xs + 2,
    flexWrap: "wrap",
  },

  /* ─── RIGHT CONTENT - IMAGE ─── */

  imageContainer: {
    width: 130,
    height: 130,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: Spacing.md,
    zIndex: 4,
    position: "relative",
  },

  imageShadow: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(0, 0, 0, 0.25)",
    bottom: -20,
    right: -20,
    zIndex: 0,
    ...Shadow.strong,
  },

  image: {
    width: 140,
    height: 140,
    zIndex: 5,
  },
});
