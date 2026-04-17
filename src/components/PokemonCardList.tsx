import React, { memo, useEffect, useMemo, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { PokemonListItem } from "../types/Pokemon";
import {
  Colors,
  Radius,
  Shadow,
  Spacing,
  Typography,
  TypeColors,
  TypeGradients,
} from "../theme";
import TypeBadge from "./TypeBadge";
import { rgba } from "../utils/color";
import { getSpriteUrl } from "../utils/getSpiritImage";
import { TABLET_BREAKPOINT } from "../utils/constant";
import { getIdFromUrl } from "../utils/getIdFromUrl";
import {
  getBadgesStyle,
  getCardStyle,
  getImageStyle,
  getLeftStyle,
  getNameTextStyle,
  getRightStyle,
  getWrapperStyle,
} from "../utils/getStyles";

interface Props {
  item: PokemonListItem;
  index?: number;
  onPress: () => void;
  selectedType?: string;
}

function PokemonCardListInner({
  item,
  onPress,
  index = 0,
  selectedType,
}: Props) {
  const { width: windowWidth } = useWindowDimensions();
  const isTablet = windowWidth >= TABLET_BREAKPOINT;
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
  const translateY = useRef(new Animated.Value(shouldAnimate ? 12 : 0)).current;

  useEffect(() => {
    if (!shouldAnimate) return;
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 260,
        delay: Math.min(index * 25, 260),
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        delay: Math.min(index * 25, 260),
        useNativeDriver: true,
        tension: 85,
        friction: 10,
      }),
    ]).start();
  }, [shouldAnimate]);

  const onPressIn = () =>
    Animated.spring(scale, {
      toValue: 0.965,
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
        getWrapperStyle(isTablet),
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
          start={{ x: 0.0, y: 0.15 }}
          end={{ x: 1.0, y: 0.95 }}
          style={[styles.card, getCardStyle(isTablet)]}
        >
          <View
            style={[styles.shine, { backgroundColor: rgba("#FFFFFF", 0.1) }]}
          />
          <View
            style={[styles.bubble, { backgroundColor: rgba(typeBase, 0.14) }]}
          />

          <View style={[styles.left, getLeftStyle(isTablet)]}>
            <Text
              style={[styles.nameText, getNameTextStyle(isTablet)]}
              numberOfLines={1}
            >
              {name}
            </Text>

            {types.length > 0 && (
              <View style={[styles.badges, getBadgesStyle(isTablet)]}>
                {types.map((t) => (
                  <TypeBadge
                    key={t}
                    type={t}
                    size={isTablet ? "sm" : "md"}
                    tone="overlay"
                  />
                ))}
              </View>
            )}
          </View>

          <View style={[styles.right, getRightStyle(isTablet)]}>
            <Image
              source={{ uri: sprite }}
              style={[styles.image, getImageStyle(isTablet)]}
              resizeMode="contain"
              fadeDuration={0}
            />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default memo(PokemonCardListInner);

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: Spacing.sm,
  },
  touch: {
    borderRadius: Radius.xl,
  },
  card: {
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    minHeight: 124,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    ...Shadow.card,
  },
  shine: {
    position: "absolute",
    top: -18,
    left: -18,
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  bubble: {
    position: "absolute",
    right: -20,
    bottom: -20,
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  left: {
    flex: 1,
    paddingRight: Spacing.md,
  },
  idText: {
    ...Typography.micro,
    color: rgba("#FFFFFF", 0.82),
    marginBottom: 4,
  },
  nameText: {
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: -0.6,
    color: Colors.surface,
    textTransform: "capitalize",
  },
  badges: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.md,
    flexWrap: "wrap",
  },
  right: {
    width: 112,
    alignItems: "flex-end",
    justifyContent: "center",
    position: "relative",
  },
  imageShadow: {
    position: "absolute",
    width: 84,
    height: 18,
    borderRadius: 99,
    bottom: 18,
    right: 14,
    backgroundColor: rgba("#000000", 0.16),
    transform: [{ scaleX: 1.1 }],
  },
  image: {
    width: 102,
    height: 102,
  },
});
