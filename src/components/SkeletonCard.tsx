import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, useWindowDimensions } from "react-native";
import { Colors, Radius, Spacing, Shadow } from "../theme";
import { TABLET_BREAKPOINT } from "../utils/constant";

interface Props {
  isGrid: boolean;
}

function getSkeletonDimensions(isTablet: boolean, isGrid: boolean) {
  if (isGrid) {
    return {
      imageSize: isTablet ? 100 : 80,
      minHeight: isTablet ? 200 : 190,
      padding: Spacing.lg,
      margin: Spacing.sm,
    };
  }
  return {
    imageSize: isTablet ? 90 : 72,
    cardHeight: isTablet ? 150 : 124,
    cardPadding: isTablet ? Spacing.md : Spacing.md,
    imageMarginRight: isTablet ? Spacing.sm : Spacing.md,
    marginVertical: Spacing.sm,
    flex: isTablet ? 1 / 3 : 1,
  };
}

export default function SkeletonCard({ isGrid }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const isTablet = screenWidth >= TABLET_BREAKPOINT;
  const shimmer = useRef(new Animated.Value(-screenWidth)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmer, {
        toValue: screenWidth,
        duration: 1100,
        useNativeDriver: true,
      }),
    ).start();
  }, [screenWidth, shimmer]);

  const shimmerStyle = {
    transform: [{ translateX: shimmer }],
  };

  const dims = getSkeletonDimensions(isTablet, isGrid);

  const Bone = ({ style }: { style: object }) => (
    <View style={[styles.bone, style]}>
      <Animated.View style={[styles.shimmerOverlay, shimmerStyle]} />
    </View>
  );

  if (isGrid) {
    return (
      <View
        style={[
          styles.gridCard,
          {
            minHeight: dims.minHeight,
            padding: dims.padding,
            margin: dims.margin,
          },
        ]}
      >
        <Bone
          style={[
            styles.gridImage,
            { width: dims.imageSize, height: dims.imageSize },
          ]}
        />
        <Bone style={styles.gridLine} />
        <Bone style={styles.gridLineShort} />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.listWrapper,
        { flex: dims.flex, marginVertical: dims.marginVertical },
      ]}
    >
      <View
        style={[
          styles.listCard,
          {
            minHeight: dims.cardHeight,
            padding: dims.cardPadding,
          },
        ]}
      >
        <Bone
          style={[
            styles.listImage,
            {
              width: dims.imageSize,
              height: dims.imageSize,
              marginRight: dims.imageMarginRight,
            },
          ]}
        />
        <View style={styles.listLines}>
          <Bone style={styles.listLineShort} />
          <Bone style={styles.listLineLong} />
        </View>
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
    borderRadius: Radius.lg,
    backgroundColor: Colors.surface,
    alignItems: "center",
    ...Shadow.card,
  },
  gridImage: { borderRadius: Radius.md },
  gridLine: { width: "65%", height: 10, marginTop: Spacing.md },
  gridLineShort: { width: "40%", height: 8, marginTop: Spacing.xs },

  listWrapper: {
    marginHorizontal: 0,
  },
  listCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: Radius.lg,
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    ...Shadow.card,
  },
  listImage: {
    borderRadius: Radius.md,
  },
  listLines: { flex: 1, gap: Spacing.sm },
  listLineShort: { width: "30%", height: 9 },
  listLineLong: { width: "55%", height: 13 },
});
