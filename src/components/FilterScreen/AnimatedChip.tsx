import { useRef } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors, Radius, Spacing, TypeColors } from "../../theme";
import { getSpriteUrl } from "../../utils/getSpiritImage";

const TYPE_POKEMON_ID: Record<string, string> = {
  all: "25",
  fire: "6",
  water: "9",
  grass: "3",
  electric: "135",
  psychic: "150",
  ice: "131",
  dragon: "149",
  dark: "197",
  fairy: "35",
  fighting: "448",
  flying: "16",
  poison: "29",
  ground: "28",
  rock: "74",
  bug: "12",
  ghost: "94",
  steel: "208",
  normal: "143",
};

export default function AnimatedChip({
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
        <View
          style={[
            styles.chipActiveDot,
            { backgroundColor: typeColor, opacity: isActive ? 1 : 0 },
          ]}
        />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  chipWrap: { flex: 1, padding: Spacing.xs },
  chip: {
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.xs,
    borderRadius: Radius.lg,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    minHeight: 96,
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
    fontSize: 11.5,
    fontWeight: "800",
    textTransform: "capitalize",
    color: Colors.textSecondary,
    marginTop: 2,
    letterSpacing: 0.2,
    minHeight: 16,
  },
});
