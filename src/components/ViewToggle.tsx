import React, { useRef, useEffect } from "react";
import { TouchableOpacity, StyleSheet, View, Animated } from "react-native";
import { ViewMode } from "../types/Pokemon";
import { Colors, Radius, Spacing, Shadow } from "../theme";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  mode: ViewMode;
  onToggle: () => void;
}

const BTN_W = 36;

export default function ViewToggle({ mode, onToggle }: Props) {
  const slideAnim = useRef(new Animated.Value(mode === "grid" ? 0 : BTN_W)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: mode === "grid" ? 0 : BTN_W,
      useNativeDriver: true,
      speed: 30,
      bounciness: 0,
    }).start();
  }, [mode]);

  return (
    <View style={styles.track}>
      {/* Sliding pill */}
      <Animated.View style={[styles.pill, { transform: [{ translateX: slideAnim }] }]} />

      <TouchableOpacity
        onPress={() => mode !== "grid" && onToggle()}
        style={styles.btn}
        hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
      >
        <Ionicons
          name="grid-outline"
          size={16}
          color={mode === "grid" ? Colors.primary : Colors.textMuted}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => mode !== "list" && onToggle()}
        style={styles.btn}
        hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
      >
        <Ionicons
          name="list-outline"
          size={18}
          color={mode === "list" ? Colors.primary : Colors.textMuted}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    backgroundColor: "#E9EDF4",
    borderRadius: 16,
    padding: 3,
    position: "relative",
    borderWidth: 1,
    borderColor: "#DDE3EC",
  },
  pill: {
    position: "absolute",
    top: 3,
    left: 3,
    width: BTN_W,
    height: BTN_W - 6,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    shadowColor: Colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  btn: {
    width: BTN_W,
    height: BTN_W - 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.full,
  },
});
