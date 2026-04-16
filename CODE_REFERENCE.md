# Premium List View UI - Code Reference

## Component Overview

The enhanced `PokemonCardList` component showcases premium design patterns in React Native.

---

## Key Code Sections

### 1. Gradient Color Mapping

```typescript
// From theme.ts - Type-based gradients
export const TypeGradients: Record<string, [string, string]> = {
  fire: ["#FF6B35", "#FF8F4D"],
  water: ["#2196F3", "#42A5F5"],
  grass: ["#4CAF50", "#66BB6A"],
  electric: ["#FFC107", "#FFD54F"],
  psychic: ["#E91E63", "#EC407A"],
  ice: ["#00BCD4", "#26C6DA"],
  dragon: ["#5C35CC", "#7E57C2"],
  dark: ["#37474F", "#546E7A"],
  // ... more types
};

// In component
const [gradStart, gradEnd] = getGradientColorsByType(primaryType);
```

### 2. LinearGradient Setup

```typescript
<LinearGradient
  colors={[gradStart, gradEnd]}
  start={{ x: 0, y: 0 }}      // Top-left
  end={{ x: 1, y: 1 }}        // Bottom-right (diagonal)
  style={[styles.gradientBase]}
>
  {/* Card content */}
</LinearGradient>
```

### 3. Layered Overlay System

```typescript
{/* Card Container with overlays */}
<View style={styles.card}>

  {/* Layer 1: Highlight Circle (top-right glow) */}
  <View style={styles.highlightCircle} />

  {/* Layer 2: Soft Gradient Overlay (8% black) */}
  <View style={styles.gradientOverlay} />

  {/* Layer 3: Text Contrast Strip (12% black, left 55%) */}
  <View style={styles.textOverlayStrip} />

  {/* Content: Text and Badges (zIndex: 3) */}
  <View style={styles.leftContent}>
    {/* ID, Name, Badges */}
  </View>

  {/* Layer 4: Gloss Overlay (10% white, top 40%) */}
  <View style={styles.glossOverlay} />

  {/* Image with Shadow (zIndex: 4-5) */}
  <View style={styles.imageContainer}>
    <View style={styles.imageShadow} />
    <Image style={styles.image} />
  </View>

  {/* Layer 5: Border Accent (bottom 2px) */}
  <View style={[styles.borderAccent, { backgroundColor: gradEnd }]} />

</View>
```

### 4. Animation Setup

```typescript
// Entry animation (cascade effect)
useEffect(() => {
  Animated.parallel([
    // Fade in opacity
    Animated.timing(opacity, {
      toValue: 1,
      duration: 360,
      delay: Math.min(index * 50, 400), // Stagger by 50ms per item
      useNativeDriver: true,
    }),
    // Slide from left
    Animated.spring(translateX, {
      toValue: 0,
      delay: Math.min(index * 50, 400),
      useNativeDriver: true,
      tension: 70, // Springiness
      friction: 8, // Bounciness control
    }),
  ]).start();
}, []);

// Press animation (scale down)
const onPressIn = () =>
  Animated.spring(scale, {
    toValue: 0.97, // 3% reduction
    useNativeDriver: true,
    speed: 40,
    bounciness: 0, // No bounce on press
  }).start();

// Release animation (scale back up)
const onPressOut = () =>
  Animated.spring(scale, {
    toValue: 1,
    useNativeDriver: true,
    speed: 20,
    bounciness: 4, // Bouncy return
  }).start();
```

### 5. Image Floating Effect

```typescript
{/* Image Container */}
<View style={styles.imageContainer}>
  {/* Shadow circle beneath image */}
  <View style={styles.imageShadow} />

  {/* Actual Pokemon image (extends beyond container) */}
  <Image
    source={{ uri: sprite }}
    style={styles.image}
    resizeMode="contain"
    fadeDuration={200}
  />
</View>

// Styles
imageContainer: {
  width: 130,              // Container viewport
  height: 130,
  justifyContent: "center",
  alignItems: "center",
  marginLeft: Spacing.md,
  zIndex: 4,
  position: "relative",
},

imageShadow: {
  position: "absolute",
  width: 140,              // Larger than image
  height: 140,
  borderRadius: 70,
  backgroundColor: "rgba(0, 0, 0, 0.25)",
  bottom: -20,             // Positioned below
  right: -20,              // Positioned right
  zIndex: 0,               // Behind image
  ...Shadow.strong,        // Premium shadow
},

image: {
  width: 140,              // Larger than container (overflows)
  height: 140,
  zIndex: 5,               // Above everything
},
```

### 6. Text Content Structure

```typescript
{/* Left Content Area */}
<View style={styles.leftContent}>

  {/* Pokemon ID */}
  <Text style={styles.idText}>
    #{id.padStart(3, "0")}
  </Text>
  {/* Example: #001 */}

  {/* Pokemon Name */}
  <Text style={styles.nameText} numberOfLines={1}>
    {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
  </Text>
  {/* Example: Pikachu */}

  {/* Type Badges */}
  <View style={styles.typeContainer}>
    {types.map((typeObj) => (
      <TypeBadge
        key={typeObj.type.name}
        type={typeObj.type.name}
        size="sm"
      />
    ))}
  </View>
  {/* Example: [Electric] [Static] */}

</View>
```

---

## Style Constants Reference

### Card Dimensions

```typescript
const styles = StyleSheet.create({
  card: {
    minHeight: 125, // 125px height
    borderRadius: 24, // Radius.xl + 4
    paddingHorizontal: 16, // Spacing.lg
    paddingVertical: 16, // Spacing.lg
  },

  imageContainer: {
    width: 130,
    height: 130,
    marginLeft: 12, // Spacing.md
  },

  image: {
    width: 140, // 10px overflow on each side
    height: 140,
  },
});
```

### Overlay Styling

```typescript
const styles = StyleSheet.create({
  // Base gradient (LinearGradient component)
  gradientBase: {
    borderRadius: 24,
    overflow: "hidden",
  },

  // Highlight circle (top-right glow)
  highlightCircle: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255, 255, 255, 0.06)", // 6% white
    top: -50, // Partially hidden top
    right: -40, // Partially hidden right
    zIndex: 1,
  },

  // Soft gradient darkening
  gradientOverlay: {
    position: "absolute",
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.08)", // 8% black
    zIndex: 1,
  },

  // Text contrast strip (left 55%)
  textOverlayStrip: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    width: "55%",
    backgroundColor: "rgba(0, 0, 0, 0.12)", // 12% black
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
    zIndex: 1,
  },

  // Gloss shine (top 40%)
  glossOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "40%",
    backgroundColor: "rgba(255, 255, 255, 0.1)", // 10% white
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    zIndex: 2,
  },

  // Bottom accent line
  borderAccent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    opacity: 0.4,
    zIndex: 3,
  },
});
```

### Typography

```typescript
const styles = StyleSheet.create({
  idText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
    opacity: 0.75,
    letterSpacing: 1.2,
    marginBottom: 4,
  },

  nameText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 12,
    letterSpacing: -0.5,
  },

  typeContainer: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
});
```

### Shadow System

```typescript
// From theme.ts
export const Shadow = {
  card: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  strong: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.14,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },

  premium: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
};

// Applied to card
...Shadow.premium,
```

---

## Integration Example

### In FlatList (HomeScreen)

```typescript
<FlatList
  data={allPokemon}
  renderItem={({ item, index }) => (
    <PokemonCardList
      item={item}
      index={index}
      pokemonDetail={pokemonDetails[item.name]}
      isLoading={loadingStates[item.name]}
      onPress={() =>
        navigation.navigate("Detail", { name: item.name })
      }
    />
  )}
  keyExtractor={(item) => item.name}
  scrollEnabled={true}
  showsVerticalScrollIndicator={false}
/>
```

---

## Color Usage Examples

### Fire Type

```typescript
colors={["#FF6B35", "#FF8F4D"]}
// Gradient from saturated orange to light orange
```

### Water Type

```typescript
colors={["#2196F3", "#42A5F5"]}
// Gradient from saturated blue to light blue
```

### Grass Type

```typescript
colors={["#4CAF50", "#66BB6A"]}
// Gradient from saturated green to light green
```

---

## Performance Tips

### 1. Use Native Driver for Animations

```typescript
// ✅ Good - runs on native thread
useNativeDriver: true,

// ❌ Bad - runs on JavaScript thread
useNativeDriver: false,
```

### 2. Limit Overlay Count

- Current: 5 overlays (optimal balance)
- Don't exceed 7 for performance
- Each overlay has minimal cost

### 3. Image Optimization

```typescript
// Use CDN for fast loading
getSpriteUrl: (id: string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/.../${id}.png`

// Fade smoothly
fadeDuration={200}

// Use contain mode
resizeMode="contain"
```

### 4. Stagger Animation Control

```typescript
// Limits maximum delay to 400ms
delay: Math.min(index * 50, 400);
```

---

## Customization Recipes

### Recipe 1: Slower Cascade Animation

```typescript
// Change delay multiplier and max
delay: Math.min(index * 100, 600);
```

### Recipe 2: Different Gradient Direction

```typescript
<LinearGradient
  start={{ x: 0, y: 0 }}
  end={{ x: 0, y: 1 }}  // Vertical instead of diagonal
/>
```

### Recipe 3: More Pronounced Press Feedback

```typescript
onPressIn = () =>
  Animated.spring(scale, {
    toValue: 0.92, // 8% reduction instead of 3%
  });
```

### Recipe 4: Increase Image Overflow

```typescript
image: {
  width: 160,     // Larger image
  height: 160,
}
```

### Recipe 5: Stronger Text Contrast

```typescript
textOverlayStrip: {
  backgroundColor: "rgba(0, 0, 0, 0.20)",  // 20% instead of 12%
}
```

---

## Troubleshooting

### Issue: Dull Colors on Android

**Solution:** Ensure `elevation` property is set:

```typescript
card: {
  ...Shadow.premium,  // Includes elevation
}
```

### Issue: Image Not Showing

**Solution:** Check image URL and verify zIndex:

```typescript
image: {
  zIndex: 5,  // Must be higher than overlays
}
```

### Issue: Animation Jank

**Solution:** Ensure all animations use native driver:

```typescript
useNativeDriver: true,
```

### Issue: Text Not Readable

**Solution:** Verify text overlay strip is present:

```typescript
textOverlayStrip: {
  backgroundColor: "rgba(0, 0, 0, 0.12)",
}
```

---

## Files Modified

1. **PokemonCardList.tsx** - Main component implementation
   - All styling and animations
   - Type gradient integration
   - Overlay system

2. **Dependencies Added**
   - `expo-linear-gradient` for gradient support

---

## Summary

This reference provides complete implementation details for the premium list view UI. All code sections are production-ready and optimized for performance and visual quality.
