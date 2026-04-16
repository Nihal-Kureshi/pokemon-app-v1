import React, { useRef, useEffect } from "react";
import { TouchableOpacity, StyleSheet, View, Text, Animated } from "react-native";
import { ViewMode } from "../types/Pokemon";
import { Colors, Radius, Spacing, Shadow } from "../theme";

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
        <Text style={[styles.icon, mode === "grid" && styles.iconActive]}>⊞</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => mode !== "list" && onToggle()}
        style={styles.btn}
        hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
      >
        <Text style={[styles.icon, mode === "list" && styles.iconActive]}>☰</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    backgroundColor: Colors.border,
    borderRadius: Radius.full,
    padding: 3,
    position: "relative",
  },
  pill: {
    position: "absolute",
    top: 3,
    left: 3,
    width: BTN_W,
    height: BTN_W - 6,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    ...Shadow.light,
  },
  btn: {
    width: BTN_W,
    height: BTN_W - 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.full,
  },
  icon: { fontSize: 15, color: Colors.textMuted },
  iconActive: { color: Colors.primary },
});
