export interface PokemonListItem {
  name: string;
  url: string;
  types?: string[];
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface TypeListResponse {
  results: PokemonListItem[];
}

export interface PokemonByTypeEntry {
  pokemon: PokemonListItem;
  slot: number;
}

export interface PokemonByTypeResponse {
  pokemon: PokemonByTypeEntry[];
}

export type ViewMode = "list" | "grid";

export interface PokemonStat {
  base_stat: number;
  stat: { name: string };
}

export interface PokemonType {
  slot: number;
  type: { name: string };
}

export interface PokemonMove {
  move: { name: string; url: string };
  version_group_details: {
    level_learned_at: number;
    move_learn_method: { name: string };
  }[];
}

export interface MoveDetail {
  name: string;
  type: { name: string };
  power: number | null;
  pp: number | null;
  damage_class: { name: string };
}

export interface PokemonSpecies {
  evolution_chain: { url: string };
  flavor_text_entries: {
    flavor_text: string;
    language: { name: string };
    version: { name: string };
  }[];
}

export interface EvolutionChain {
  chain: EvolutionLink;
}

export interface EvolutionLink {
  species: { name: string; url: string };
  evolution_details: { min_level: number | null }[];
  evolves_to: EvolutionLink[];
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: {
    front_default: string | null;
    back_default: string | null;
  };
  abilities: {
    ability: { name: string; url: string };
    is_hidden: boolean;
  }[];
  types: PokemonType[];
  stats: PokemonStat[];
  moves: PokemonMove[];
  species: { url: string };
}

export type RootStackParamList = {
  Home: undefined;
  Filter: undefined;
  Detail: { name: string };
};
