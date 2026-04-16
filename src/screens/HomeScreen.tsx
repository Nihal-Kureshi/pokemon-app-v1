import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  RootStackParamList,
  PokemonListItem,
  ViewMode,
} from "../types/Pokemon";
import {
  useGetPokemonListQuery,
  useGetPokemonByTypeQuery,
} from "../api/pokemonApi";
import { useFilter } from "../context/FilterContext";
import PokemonCard from "../components/PokemonCard";
import SearchBar from "../components/SearchBar";
import ViewToggle from "../components/ViewToggle";
import SkeletonCard from "../components/SkeletonCard";
import { Colors, Spacing, Radius, Shadow, Typography } from "../theme";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const PAGE_SIZE = 20;
const SKELETON_COUNT = 8;

export default function HomeScreen({ navigation }: Props) {
  const { selectedType } = useFilter();

  const [offset, setOffset] = useState(0);
  const [allPokemon, setAllPokemon] = useState<PokemonListItem[]>([]);
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const isFetchingMore = useRef(false);
  const prevType = useRef(selectedType);

  const isFiltered = selectedType !== "all";

  const {
    data: listData,
    isFetching: listFetching,
    isError: listError,
    refetch: refetchList,
  } = useGetPokemonListQuery(
    { limit: PAGE_SIZE, offset },
    { skip: isFiltered },
  );

  const {
    data: typeData,
    isFetching: typeFetching,
    isError: typeError,
    refetch: refetchType,
  } = useGetPokemonByTypeQuery(selectedType, { skip: !isFiltered });

  const isFetching = isFiltered ? typeFetching : listFetching;
  const isError = isFiltered ? typeError : listError;

  useEffect(() => {
    if (prevType.current !== selectedType) {
      prevType.current = selectedType;
      setAllPokemon([]);
      setOffset(0);
      isFetchingMore.current = false;
    }
  }, [selectedType]);

  useEffect(() => {
    if (isFiltered || !listData?.results) return;
    setAllPokemon((prev) => {
      const existingNames = new Set(prev.map((p) => p.name));
      const fresh = listData.results.filter((p) => !existingNames.has(p.name));
      return offset === 0 ? listData.results : [...prev, ...fresh];
    });
    isFetchingMore.current = false;
    if (isRefreshing) setIsRefreshing(false);
  }, [listData]);

  useEffect(() => {
    if (!isFiltered || !typeData?.pokemon) return;
    setAllPokemon(typeData.pokemon.map((entry) => entry.pokemon));
    if (isRefreshing) setIsRefreshing(false);
  }, [typeData]);

  const handleLoadMore = useCallback(() => {
    if (isFiltered || isFetching || isFetchingMore.current || !listData?.next)
      return;
    isFetchingMore.current = true;
    setOffset((prev) => prev + PAGE_SIZE);
  }, [isFiltered, isFetching, listData?.next]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setAllPokemon([]);
    isFetchingMore.current = false;
    if (isFiltered) {
      refetchType();
    } else if (offset !== 0) {
      setOffset(0);
    } else {
      refetchList();
    }
  }, [isFiltered, offset, refetchList, refetchType]);

  const filtered = search.trim()
    ? allPokemon.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()),
      )
    : allPokemon;

  const isInitialLoad = isFetching && allPokemon.length === 0;
  const filterActive = selectedType !== "all";

  const header: React.ReactNode = (
    <View style={styles.header}>
      {/* Brand row */}
      <View style={styles.brandRow}>
        <View style={styles.brandLeft}>
          <View style={styles.pokeballIcon}>
            <View style={styles.pokeballTop} />
            <View style={styles.pokeballDivider} />
            <View style={styles.pokeballBottom} />
            <View style={styles.pokeballCenter} />
          </View>
          <Text style={styles.brandTitle}>Pokédex</Text>
        </View>
        <TouchableOpacity
          style={[styles.filterBtn, filterActive && styles.filterBtnActive]}
          onPress={() => navigation.navigate("Filter")}
          activeOpacity={0.75}
        >
          {filterActive ? (
            <Text style={styles.filterIconActive}>✕</Text>
          ) : (
            <View style={styles.filterLines}>
              <View style={styles.filterLine} />
              <View style={[styles.filterLine, { width: 12 }]} />
              <View style={[styles.filterLine, { width: 8 }]} />
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Search row */}
      <View style={styles.searchRow}>
        <View style={styles.searchWrap}>
          <SearchBar value={search} onChange={setSearch} />
        </View>
      </View>

      {/* Sub row with count and toggle */}
      <View style={styles.subRow}>
        <Text style={styles.countText}>
          {filterActive
            ? `Filtered: ${selectedType.toUpperCase()}`
            : `${filtered.length} Pokémon Found`}
        </Text>
        <ViewToggle
          mode={viewMode}
          onToggle={() => setViewMode((p) => (p === "list" ? "grid" : "list"))}
        />
      </View>
    </View>
  );

  if (isError) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.errorEmoji}>⚠️</Text>
        <Text style={styles.errorText}>Failed to load Pokémon.</Text>
      </SafeAreaView>
    );
  }

  return (
    <>
      {/* <SafeAreaView style={{ flex: 0, backgroundColor: Colors.background }} /> */}
      <SafeAreaView style={styles.container}>
        {header}
        {isInitialLoad ? (
          <FlatList
            key={`skeleton-${viewMode}`}
            data={Array.from({ length: SKELETON_COUNT })}
            keyExtractor={(_, i) => `sk-${i}`}
            numColumns={viewMode === "grid" ? 2 : 1}
            renderItem={() => <SkeletonCard isGrid={viewMode === "grid"} />}
            contentContainerStyle={styles.listContent}
            scrollEnabled={false}
          />
        ) : (
          <FlatList
            key={viewMode}
            data={filtered}
            keyExtractor={(item) => item.name}
            numColumns={viewMode === "grid" ? 2 : 1}
            columnWrapperStyle={
              viewMode === "grid" ? styles.columnWrapper : undefined
            }
            renderItem={({ item, index }) => (
              <PokemonCard
                item={item}
                isGrid={viewMode === "grid"}
                index={index}
                onPress={() =>
                  navigation.navigate("Detail", { name: item.name })
                }
              />
            )}
            onEndReached={search.trim() ? undefined : handleLoadMore}
            onEndReachedThreshold={0.4}
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            contentContainerStyle={
              filtered.length === 0 ? styles.emptyContainer : styles.listContent
            }
            ListFooterComponent={
              isFetching && allPokemon.length > 0 ? (
                <View style={styles.footer}>
                  <ActivityIndicator size="small" color={Colors.primary} />
                </View>
              ) : null
            }
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyEmoji}>🔍</Text>
                <Text style={styles.emptyTitle}>No Pokémon found</Text>
                <Text style={styles.emptySubtitle}>
                  Try a different name or filter
                </Text>
              </View>
            }
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },

  // Enhanced Header
  header: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    ...Shadow.premium,
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
  },
  brandLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },

  // Premium Pokéball Icon
  pokeballIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: Colors.primary,
    overflow: "hidden",
    position: "relative",
    backgroundColor: Colors.surface,
  },
  pokeballTop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "50%",
    backgroundColor: Colors.primary,
  },
  pokeballBottom: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "50%",
    backgroundColor: Colors.surface,
  },
  pokeballDivider: {
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
    height: 2.5,
    backgroundColor: Colors.textPrimary,
    marginTop: -1.25,
    zIndex: 1,
  },
  pokeballCenter: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.surface,
    borderWidth: 2.5,
    borderColor: Colors.textPrimary,
    top: "50%",
    left: "50%",
    marginTop: -5,
    marginLeft: -5,
    zIndex: 2,
  },

  brandTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.textPrimary,
    letterSpacing: -0.8,
  },

  // Filter Button - Premium Style
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.xl,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: Colors.border,
    ...Shadow.light,
  },
  filterBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterIconActive: {
    fontSize: 14,
    color: Colors.surface,
    fontWeight: "800",
  },
  filterLines: {
    gap: 4,
    alignItems: "flex-end",
  },
  filterLine: {
    width: 16,
    height: 2.5,
    backgroundColor: Colors.textSecondary,
    borderRadius: Radius.sm,
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  searchWrap: {
    flex: 1,
  },

  subRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: Spacing.sm,
  },
  countText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: "600",
    letterSpacing: 0.3,
  },

  // List Content
  columnWrapper: {
    justifyContent: "space-between",
    paddingHorizontal: Spacing.sm,
    gap: Spacing.sm,
  },
  listContent: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: Spacing.lg,
    paddingBottom: Spacing.xxxl * 1.5,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  footer: {
    paddingVertical: Spacing.xl,
    alignItems: "center",
  },

  // Empty State
  emptyState: {
    alignItems: "center",
    gap: Spacing.md,
  },
  emptyEmoji: {
    fontSize: 56,
    marginBottom: Spacing.xs,
  },
  emptyTitle: {
    ...Typography.subtitle,
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    ...Typography.body,
    color: Colors.textMuted,
  },

  errorEmoji: {
    fontSize: 44,
    marginBottom: Spacing.md,
  },
  errorText: {
    ...Typography.body,
    color: Colors.primary,
  },
});
