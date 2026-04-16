import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Dimensions } from "react-native";
import { Colors, Radius, Spacing, Shadow } from "../theme";

interface Props {
  isGrid: boolean;
}

const SCREEN_W = Dimensions.get("window").width;

export default function SkeletonCard({ isGrid }: Props) {
  const shimmer = useRef(new Animated.Value(-SCREEN_W)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmer, {
        toValue: SCREEN_W,
        duration: 1100,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const shimmerStyle = {
    transform: [{ translateX: shimmer }],
  };

  const Bone = ({ style }: { style: object }) => (
    <View style={[styles.bone, style]}>
      <Animated.View style={[styles.shimmerOverlay, shimmerStyle]} />
    </View>
  );

  if (isGrid) {
    return (
      <View style={styles.gridCard}>
        <Bone style={styles.gridImage} />
        <Bone style={styles.gridLine} />
        <Bone style={styles.gridLineShort} />
      </View>
    );
  }

  return (
    <View style={styles.listCard}>
      <Bone style={styles.listImage} />
      <View style={styles.listLines}>
        <Bone style={styles.listLineShort} />
        <Bone style={styles.listLineLong} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bone: {
    backgroundColor: Colors.border,
    borderRadius: Radius.sm,
    overflow: "hidden",
  },
  shimmerOverlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 80,
    backgroundColor: "rgba(255,255,255,0.55)",
  },

  gridCard: {
    flex: 1,
    margin: Spacing.xs,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surface,
    alignItems: "center",
    padding: Spacing.lg,
    minHeight: 148,
    ...Shadow.light,
  },
  gridImage: { width: 80, height: 80, borderRadius: Radius.md },
  gridLine: { width: "65%", height: 10, marginTop: Spacing.md },
  gridLineShort: { width: "40%", height: 8, marginTop: Spacing.xs },

  listCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.xs,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    ...Shadow.light,
  },
  listImage: { width: 72, height: 72, borderRadius: Radius.md, marginRight: Spacing.md },
  listLines: { flex: 1, gap: Spacing.sm },
  listLineShort: { width: "30%", height: 9 },
  listLineLong: { width: "55%", height: 13 },
});
