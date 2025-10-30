import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {PrizesState, Prize} from '../types';
import * as db from '../../database/schema';

const initialState: PrizesState = {
  prizes: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchPrizes = createAsyncThunk('prizes/fetchAll', async () => {
  const prizes = await db.getAllPrizes();
  return prizes;
});

export const addPrize = createAsyncThunk(
  'prizes/add',
  async (data: {name: string; totalQuantity: number; notes: string}) => {
    const id = await db.createPrize(
      data.name,
      data.totalQuantity,
      data.notes,
    );
    return {id, ...data, total_quantity: data.totalQuantity};
  },
);

export const modifyPrize = createAsyncThunk(
  'prizes/modify',
  async (data: {
    id: number;
    name: string;
    totalQuantity: number;
    notes: string;
  }) => {
    await db.updatePrize(data.id, data.name, data.totalQuantity, data.notes);
    return {id: data.id, name: data.name, total_quantity: data.totalQuantity, notes: data.notes};
  },
);

export const removePrize = createAsyncThunk(
  'prizes/remove',
  async (id: number) => {
    await db.deletePrize(id);
    return id;
  },
);

// Slice
const prizesSlice = createSlice({
  name: 'prizes',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // Fetch prizes
    builder.addCase(fetchPrizes.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchPrizes.fulfilled, (state, action) => {
      state.loading = false;
      state.prizes = action.payload;
    });
    builder.addCase(fetchPrizes.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to fetch prizes';
    });

    // Add prize
    builder.addCase(addPrize.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(addPrize.fulfilled, (state, action) => {
      state.loading = false;
      state.prizes.unshift(action.payload as Prize);
    });
    builder.addCase(addPrize.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to add prize';
    });

    // Modify prize
    builder.addCase(modifyPrize.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(modifyPrize.fulfilled, (state, action) => {
      state.loading = false;
      const index = state.prizes.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.prizes[index] = action.payload as Prize;
      }
    });
    builder.addCase(modifyPrize.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to modify prize';
    });

    // Remove prize
    builder.addCase(removePrize.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(removePrize.fulfilled, (state, action) => {
      state.loading = false;
      state.prizes = state.prizes.filter(p => p.id !== action.payload);
    });
    builder.addCase(removePrize.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to remove prize';
    });
  },
});

export default prizesSlice.reducer;
