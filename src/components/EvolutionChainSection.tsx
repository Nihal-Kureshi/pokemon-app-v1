import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import {
  useGetPokemonSpeciesQuery,
  useGetEvolutionChainQuery,
} from "../api/pokemonApi";
import { EvolutionLink } from "../types/Pokemon";
import { Colors, Spacing, Radius, Shadow } from "../theme";

interface Props {
  speciesUrl: string;
  onPressPokemon: (name: string) => void;
}

interface FlatEvo {
  name: string;
  id: string;
  minLevel: number | null;
}

function flattenChain(link: EvolutionLink): FlatEvo[] {
  const idFromUrl = (url: string) =>
    url.split("/").filter(Boolean).pop() ?? "1";
  const current: FlatEvo = {
    name: link.species.name,
    id: idFromUrl(link.species.url),
    minLevel: null,
  };
  if (link.evolves_to.length === 0) return [current];
  // take first evolution path only (handles branching like Eevee gracefully)
  const next = link.evolves_to[0];
  const minLevel = next.evolution_details[0]?.min_level ?? null;
  const rest = flattenChain(next);
  rest[0].minLevel = minLevel;
  return [current, ...rest];
}

function getSpriteUrl(id: string) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export default function EvolutionChainSection({
  speciesUrl,
  onPressPokemon,
}: Props) {
  const { data: species, isFetching: speciesFetching } =
    useGetPokemonSpeciesQuery(speciesUrl);
  const { data: evoData, isFetching: evoFetching } = useGetEvolutionChainQuery(
    species?.evolution_chain.url ?? "",
    { skip: !species },
  );

  if (speciesFetching || evoFetching) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="small" color={Colors.primary} />
      </View>
    );
  }

  if (!evoData) return null;

  const chain = flattenChain(evoData.chain);

  if (chain.length <= 1) {
    return (
      <View style={styles.noEvo}>
        <Text style={styles.noEvoText}>This Pokémon does not evolve.</Text>
      </View>
    );
  }

  return (
    <View style={styles.row}>
      {chain.map((evo, i) => (
        <React.Fragment key={evo.name}>
          {/* Arrow + level between evolutions */}
          {i > 0 && (
            <View style={styles.arrow}>
              <Text style={styles.arrowIcon}>›</Text>
              {evo.minLevel && (
                <Text style={styles.levelText}>Lv.{evo.minLevel}</Text>
              )}
            </View>
          )}
          <TouchableOpacity
            style={styles.evoItem}
            onPress={() => onPressPokemon(evo.name)}
            activeOpacity={0.75}
          >
            <View style={styles.spriteWrap}>
              <Image
                source={{ uri: getSpriteUrl(evo.id) }}
                style={styles.sprite}
                resizeMode="contain"
                fadeDuration={200}
              />
            </View>
            <Text style={styles.evoName}>{evo.name}</Text>
          </TouchableOpacity>
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  loader: { paddingVertical: Spacing.xl, alignItems: "center" },
  noEvo: { paddingVertical: Spacing.md, alignItems: "center" },
  noEvoText: { fontSize: 13, color: Colors.textMuted, fontStyle: "italic" },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: Spacing.xs,
  },

  evoItem: { alignItems: "center", gap: Spacing.xs },
  spriteWrap: {
    width: 80,
    height: 80,
    borderRadius: Radius.lg,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    ...Shadow.light,
  },
  sprite: { width: 64, height: 64 },
  evoName: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.textSecondary,
    textTransform: "capitalize",
    textAlign: "center",
  },

  arrow: { alignItems: "center", gap: 2, paddingBottom: Spacing.lg },
  arrowIcon: { fontSize: 22, color: Colors.textMuted, fontWeight: "300" },
  levelText: {
    fontSize: 10,
    fontWeight: "700",
    color: Colors.primary,
    letterSpacing: 0.3,
  },
});
