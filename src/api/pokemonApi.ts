import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  PokemonListResponse,
  TypeListResponse,
  PokemonByTypeResponse,
  PokemonDetail,
  MoveDetail,
  PokemonSpecies,
  EvolutionChain,
} from "../types/Pokemon";

export const pokemonApi = createApi({
  reducerPath: "pokemonApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://pokeapi.co/api/v2/" }),
  endpoints: (builder) => ({
    getPokemonList: builder.query<
      PokemonListResponse,
      { limit: number; offset: number }
    >({
      query: ({ limit = 20, offset = 0 }) =>
        `pokemon?limit=${limit}&offset=${offset}`,
    }),

    getTypes: builder.query<TypeListResponse, void>({
      query: () => "type",
    }),

    getPokemonByType: builder.query<PokemonByTypeResponse, string>({
      query: (type) => `type/${type}`,
    }),

    getPokemonDetail: builder.query<PokemonDetail, string>({
      query: (name) => `pokemon/${name}`,
    }),

    getMoveDetail: builder.query<MoveDetail, string>({
      query: (url) => ({ url }),
    }),

    getPokemonSpecies: builder.query<PokemonSpecies, string>({
      query: (url) => ({ url }),
    }),

    getEvolutionChain: builder.query<EvolutionChain, string>({
      query: (url) => ({ url }),
    }),
  }),
});

export const {
  useGetPokemonListQuery,
  useGetTypesQuery,
  useGetPokemonByTypeQuery,
  useGetPokemonDetailQuery,
  useGetMoveDetailQuery,
  useGetPokemonSpeciesQuery,
  useGetEvolutionChainQuery,
} = pokemonApi;
