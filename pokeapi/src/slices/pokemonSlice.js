import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getPokemonById, getPokemonByName } from '../api';

export const fetchPokemonById = createAsyncThunk(
  'pokemon/fetchById',
  async (id) => {
    const response = await getPokemonById(id);
    return response;
  }
);

export const fetchPokemonByName = createAsyncThunk(
  'pokemon/fetchByName',
  async (name) => {
    const response = await getPokemonByName(name);
    return response;
  }
);

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState: {
    pokemon: null,
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemonById.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPokemonById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.pokemon = action.payload;
      })
      .addCase(fetchPokemonById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchPokemonByName.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPokemonByName.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.pokemon = action.payload;
      })
      .addCase(fetchPokemonByName.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default pokemonSlice.reducer;
