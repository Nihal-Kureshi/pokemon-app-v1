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
      transformResponse: async (response: PokemonListResponse) => {
        const results = await Promise.all(
          response.results.map(async (pokemon) => {
            try {
              const detailRes = await fetch(pokemon.url);
              if (!detailRes.ok) {
                return pokemon;
              }

              const detail = (await detailRes.json()) as PokemonDetail;
              const types = detail.types
                .slice()
                .sort((a, b) => a.slot - b.slot)
                .map((entry) => entry.type.name);

              return { ...pokemon, types };
            } catch {
              return pokemon;
            }
          }),
        );

        return { ...response, results };
      },
    }),

    getTypes: builder.query<TypeListResponse, void>({
      query: () => "type",
    }),

    getPokemonByType: builder.query<PokemonByTypeResponse, string>({
      query: (type) => `type/${type}`,
      transformResponse: async (response: PokemonByTypeResponse) => {
        const pokemon = await Promise.all(
          response.pokemon.map(async (entry) => {
            try {
              const detailRes = await fetch(entry.pokemon.url);
              if (!detailRes.ok) {
                return entry;
              }

              const detail = (await detailRes.json()) as PokemonDetail;
              const types = detail.types
                .slice()
                .sort((a, b) => a.slot - b.slot)
                .map((item) => item.type.name);

              return {
                ...entry,
                pokemon: {
                  ...entry.pokemon,
                  types,
                },
              };
            } catch {
              return entry;
            }
          }),
        );

        return { ...response, pokemon };
      },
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

    searchPokemon: builder.query<PokemonListResponse, string>({
      query: (searchTerm) => `pokemon/${searchTerm.toLowerCase()}`,
      transformResponse: async (response: PokemonDetail, _meta, searchTerm) => {
        try {
          const types = response.types
            .slice()
            .sort((a, b) => a.slot - b.slot)
            .map((entry) => entry.type.name);

          return {
            results: [
              {
                name: response.name,
                url: response.species.url,
                types,
              },
            ],
            count: 1,
            next: null,
            previous: null,
          };
        } catch {
          return {
            results: [],
            count: 0,
            next: null,
            previous: null,
          };
        }
      },
    }),

    searchPokemonByName: builder.query<PokemonListResponse, string>({
      query: (searchTerm) => `pokemon?limit=1000&offset=0`,
      transformResponse: async (
        response: PokemonListResponse,
        _meta,
        searchTerm,
      ) => {
        // Fallback: Filter full list client-side if direct lookup fails
        const filteredResults = response.results.filter((pokemon) =>
          pokemon.name.toLowerCase().includes(searchTerm.toLowerCase()),
        );

        const resultsWithTypes = await Promise.all(
          filteredResults.map(async (pokemon) => {
            try {
              const detailRes = await fetch(pokemon.url);
              if (!detailRes.ok) {
                return pokemon;
              }

              const detail = (await detailRes.json()) as PokemonDetail;
              const types = detail.types
                .slice()
                .sort((a, b) => a.slot - b.slot)
                .map((entry) => entry.type.name);

              return { ...pokemon, types };
            } catch {
              return pokemon;
            }
          }),
        );

        return {
          ...response,
          results: resultsWithTypes,
          count: resultsWithTypes.length,
        };
      },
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
  useSearchPokemonQuery,
  useSearchPokemonByNameQuery,
} = pokemonApi;
