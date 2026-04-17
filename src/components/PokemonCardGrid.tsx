import React, { memo, useEffect, useMemo, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { PokemonListItem } from "../types/Pokemon";
import {
  Colors,
  Radius,
  Shadow,
  Spacing,
  Typography,
  TypeGradients,
  TypeColors,
} from "../theme";
import TypeBadge from "./TypeBadge";
import { rgba } from "../utils/color";
import { getSpriteUrl } from "../utils/getSpiritImage";
import { getIdFromUrl } from "../utils/getIdFromUrl";

interface Props {
  item: PokemonListItem;
  index?: number;
  onPress: () => void;
  selectedType?: string;
}

function PokemonCardGridInner({
  item,
  onPress,
  index = 0,
  selectedType,
}: Props) {
  const id = getIdFromUrl(item.url);
  const sprite = getSpriteUrl(id);
  const types = item.types ?? [];
  const primaryType =
    item.types?.[0] ??
    (selectedType && selectedType !== "all" ? selectedType : "normal");

  const gradient = TypeGradients[primaryType] ?? TypeGradients.normal;
  const typeBase = TypeColors[primaryType] ?? Colors.textMuted;
  const shouldAnimate = index < 24;

  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(shouldAnimate ? 0 : 1)).current;
  const translateY = useRef(new Animated.Value(shouldAnimate ? 14 : 0)).current;

  useEffect(() => {
    if (!shouldAnimate) return;
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 280,
        delay: Math.min(index * 35, 380),
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        delay: Math.min(index * 35, 380),
        useNativeDriver: true,
        tension: 85,
        friction: 10,
      }),
    ]).start();
  }, [shouldAnimate]);

  const onPressIn = () =>
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 40,
      bounciness: 0,
    }).start();
  const onPressOut = () =>
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 18,
      bounciness: 6,
    }).start();

  const name = useMemo(
    () => item.name.charAt(0).toUpperCase() + item.name.slice(1),
    [item.name],
  );

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          opacity,
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={styles.touch}
      >
        <LinearGradient
          colors={gradient}
          start={{ x: 0.05, y: 0.0 }}
          end={{ x: 0.95, y: 1.0 }}
          style={styles.card}
        >
          <View
            style={[
              styles.glowCircle,
              { backgroundColor: rgba(typeBase, 0.18) },
            ]}
          />
          <View
            style={[
              styles.glowCircle2,
              { backgroundColor: rgba("#FFFFFF", 0.12) },
            ]}
          />

          <View style={styles.imageWrap}>
            <Image
              source={{ uri: sprite }}
              style={styles.image}
              resizeMode="contain"
              fadeDuration={0}
            />
          </View>

          <Text style={styles.nameText} numberOfLines={1}>
            {name}
          </Text>

          {types.length > 0 && (
            <View style={styles.badges}>
              {types.map((t) => (
                <TypeBadge key={t} type={t} size="sm" tone="overlay" />
              ))}
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default memo(PokemonCardGridInner);

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    padding: Spacing.sm,
  },
  touch: {
    borderRadius: Radius.xl,
  },
  card: {
    borderRadius: Radius.xl,
    minHeight: 190,
    padding: Spacing.lg,
    alignItems: "center",
    justifyContent: "flex-end",
    overflow: "hidden",
    ...Shadow.card,
  },
  glowCircle: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    top: -30,
    right: -24,
  },
  glowCircle2: {
    position: "absolute",
    width: 72,
    height: 72,
    borderRadius: 36,
    bottom: 54,
    left: -18,
  },
  idText: {
    position: "absolute",
    top: Spacing.md,
    left: Spacing.md,
    ...Typography.micro,
    color: rgba("#FFFFFF", 0.8),
  },
  imageWrap: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
    width: 112,
    height: 112,
    alignItems: "center",
    justifyContent: "center",
  },
  imageShadow: {
    position: "absolute",
    width: 74,
    height: 18,
    borderRadius: 99,
    bottom: 16,
    backgroundColor: rgba("#000000", 0.16),
    transform: [{ scaleX: 1.05 }],
  },
  image: {
    width: 106,
    height: 106,
  },
  nameText: {
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: -0.2,
    color: Colors.surface,
    textTransform: "capitalize",
  },
  badges: {
    flexDirection: "row",
    gap: Spacing.xs + 2,
    marginTop: Spacing.sm,
    flexWrap: "wrap",
    justifyContent: "center",
  },
});
