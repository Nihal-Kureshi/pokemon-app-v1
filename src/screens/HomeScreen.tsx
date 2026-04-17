import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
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
  useSearchPokemonQuery,
} from "../api/pokemonApi";
import { useFilter } from "../context/FilterContext";
import { useDebounce } from "../utils/useDebounce";
import PokemonCardGrid from "../components/PokemonCardGrid";
import PokemonCardList from "../components/PokemonCardList";
import SearchBar from "../components/SearchBar";
import ViewToggle from "../components/ViewToggle";
import SkeletonCard from "../components/SkeletonCard";
import { Colors, Spacing, Radius, Typography } from "../theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { PAGE_SIZE, SKELETON_COUNT } from "../utils/constant";
import { getNumColumns } from "../utils/getNumColumns";
import { getColumnWrapperStyle } from "../utils/getColumnWrapperStyle";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { selectedType } = useFilter();
  const { width: windowWidth } = useWindowDimensions();

  const [offset, setOffset] = useState(0);
  const [allPokemon, setAllPokemon] = useState<PokemonListItem[]>([]);
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const isFetchingMore = useRef(false);
  const prevType = useRef(selectedType);
  const prevIsSearching = useRef(false);
  const debouncedSearch = useDebounce(search, 400);

  const isFiltered = selectedType !== "all";
  const isSearching = debouncedSearch.trim().length > 2;

  const {
    data: listData,
    isFetching: listFetching,
    isError: listError,
    refetch: refetchList,
  } = useGetPokemonListQuery(
    { limit: PAGE_SIZE, offset },
    { skip: isFiltered || isSearching },
  );

  const {
    data: typeData,
    isFetching: typeFetching,
    isError: typeError,
    refetch: refetchType,
  } = useGetPokemonByTypeQuery(selectedType, {
    skip: !isFiltered || isSearching,
  });

  const {
    data: searchData,
    isFetching: searchFetching,
    isError: searchError,
  } = useSearchPokemonQuery(debouncedSearch, {
    skip: !isSearching,
  });

  const isFetching = isSearching
    ? searchFetching
    : isFiltered
      ? typeFetching
      : listFetching;
  const isError = isSearching
    ? searchError
    : isFiltered
      ? typeError
      : listError;

  useEffect(() => {
    if (prevType.current !== selectedType) {
      prevType.current = selectedType;
      setAllPokemon([]);
      setOffset(0);
      isFetchingMore.current = false;
    }
  }, [selectedType]);

  useEffect(() => {
    if (prevIsSearching.current && !isSearching) {
      prevIsSearching.current = false;
      setAllPokemon([]);
      setOffset(0);
      isFetchingMore.current = false;
    } else {
      prevIsSearching.current = isSearching;
    }
  }, [isSearching, isFiltered]);

  useEffect(() => {
    if (isSearching || isFiltered || !listData?.results) return;
    setAllPokemon((prev) => {
      const existingNames = new Set(prev.map((p) => p.name));
      const fresh = listData.results.filter((p) => !existingNames.has(p.name));
      return offset === 0 ? listData.results : [...prev, ...fresh];
    });
    isFetchingMore.current = false;
    if (isRefreshing) setIsRefreshing(false);
  }, [listData, isSearching, isFiltered]);

  useEffect(() => {
    if (!isFiltered || isSearching || !typeData?.pokemon) return;
    setAllPokemon(typeData.pokemon.map((entry) => entry.pokemon));
    if (isRefreshing) setIsRefreshing(false);
  }, [isFiltered, isRefreshing, typeData, isSearching]);

  useEffect(() => {
    if (!isSearching || !searchData?.results) return;
    setAllPokemon(searchData.results);
    if (isRefreshing) setIsRefreshing(false);
  }, [searchData, isSearching, isRefreshing]);

  const handleLoadMore = useCallback(() => {
    if (
      isFiltered ||
      isSearching ||
      isFetching ||
      isFetchingMore.current ||
      !listData?.next
    )
      return;
    isFetchingMore.current = true;
    setOffset((prev) => prev + PAGE_SIZE);
  }, [isFiltered, isSearching, isFetching, listData?.next]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setAllPokemon([]);
    isFetchingMore.current = false;
    if (isSearching) {
      return;
    } else if (isFiltered) {
      refetchType();
    } else if (offset !== 0) {
      setOffset(0);
    } else {
      refetchList();
    }
  }, [isSearching, isFiltered, offset, refetchList, refetchType]);

  const filtered = allPokemon;

  const isInitialLoad =
    (isFetching && allPokemon.length === 0) ||
    (isSearching && searchFetching && allPokemon.length === 0);
  const filterActive = selectedType !== "all";
  const toggleViewMode = useCallback(() => {
    setViewMode((p) => (p === "list" ? "grid" : "list"));
  }, []);

  const header: React.ReactNode = (
    <View style={styles.headerOuter}>
      <LinearGradient
        colors={["rgba(255,255,255,0.96)", "rgba(246,247,250,0.96)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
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
          <View style={styles.topActions}>
            <TouchableOpacity
              style={[styles.filterBtn, filterActive && styles.filterBtnActive]}
              onPress={() => navigation.navigate("Filter")}
              activeOpacity={0.75}
            >
              <Ionicons
                name={filterActive ? "funnel" : "funnel-outline"}
                size={17}
                color={filterActive ? Colors.primary : Colors.textSecondary}
              />
              <Text
                style={[
                  styles.filterBtnText,
                  filterActive && styles.filterBtnTextActive,
                ]}
              >
                {filterActive ? selectedType : "Filter"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchWrap}>
            <SearchBar value={search} onChange={setSearch} />
          </View>
        </View>

        <View style={styles.subRow}>
          <View>
            <Text style={styles.countText}>
              {filterActive
                ? `Type: ${selectedType.toUpperCase()}`
                : "All Pokémon"}
            </Text>
          </View>
          <View style={styles.toggleWrap}>
            <ViewToggle mode={viewMode} onToggle={toggleViewMode} />
          </View>
        </View>
      </LinearGradient>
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
      <SafeAreaView style={styles.container}>
        {header}
        {isInitialLoad ? (
          <FlatList
            key={`skeleton-${viewMode}`}
            data={Array.from({ length: SKELETON_COUNT })}
            keyExtractor={(_, i) => `sk-${i}`}
            numColumns={getNumColumns(viewMode, windowWidth)}
            renderItem={() => <SkeletonCard isGrid={viewMode === "grid"} />}
            columnWrapperStyle={getColumnWrapperStyle(viewMode, windowWidth)}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
          />
        ) : (
          <FlatList
            key={`${viewMode}-${Math.floor(windowWidth)}`}
            data={filtered}
            keyExtractor={(item) => item.name}
            numColumns={getNumColumns(viewMode, windowWidth)}
            columnWrapperStyle={getColumnWrapperStyle(viewMode, windowWidth)}
            renderItem={({ item, index }) =>
              viewMode === "grid" ? (
                <PokemonCardGrid
                  item={item}
                  index={index}
                  selectedType={selectedType}
                  onPress={() =>
                    navigation.navigate("Detail", { name: item.name })
                  }
                />
              ) : (
                <PokemonCardList
                  item={item}
                  index={index}
                  selectedType={selectedType}
                  onPress={() =>
                    navigation.navigate("Detail", { name: item.name })
                  }
                />
              )
            }
            onEndReached={search.trim() ? undefined : handleLoadMore}
            onEndReachedThreshold={0.4}
            windowSize={7}
            initialNumToRender={14}
            maxToRenderPerBatch={10}
            updateCellsBatchingPeriod={50}
            removeClippedSubviews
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

  headerOuter: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.sm,
  },
  header: {
    borderRadius: 22,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.8)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.8)",
    shadowColor: Colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 7,
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  brandLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },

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
    fontSize: 30,
    fontWeight: "900",
    color: Colors.textPrimary,
    letterSpacing: -0.9,
  },
  topActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  countPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    backgroundColor: "#F2F3F7",
    borderWidth: 1,
    borderColor: "#E7EAF2",
  },
  countPillLabel: {
    ...Typography.caption,
    color: Colors.textPrimary,
    fontWeight: "800",
  },
  countPillText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },

  // Filter Button - Premium Style
  filterBtn: {
    minWidth: 44,
    height: 44,
    borderRadius: Radius.full,
    backgroundColor: "#F8FAFD",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
    paddingHorizontal: 12,
    borderWidth: 1.5,
    borderColor: "#E6E9F0",
    shadowColor: Colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  filterBtnActive: {
    backgroundColor: "rgba(231, 76, 60, 0.10)",
    borderColor: "rgba(231, 76, 60, 0.35)",
  },
  filterBtnText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: "700",
    textTransform: "capitalize",
    letterSpacing: 0.2,
  },
  filterBtnTextActive: {
    color: Colors.primary,
    fontWeight: "800",
  },
  // (kept for layout compatibility; icon is now Ionicons)

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  searchWrap: {
    flex: 1,
  },

  subRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: Spacing.xs,
  },
  countText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  toggleWrap: {
    backgroundColor: "#EFF1F6",
    padding: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: "#E3E7EF",
  },

  // List Content
  columnWrapper: {
    justifyContent: "space-evenly",
    paddingHorizontal: Spacing.sm,
    gap: Spacing.sm,
  },
  columnWrapperTablet: {
    justifyContent: "space-evenly",
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
  },
  listContent: {
    paddingHorizontal: 0,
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
