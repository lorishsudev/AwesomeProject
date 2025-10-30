import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {WinnersState} from '../types';
import * as db from '../../database/schema';

const initialState: WinnersState = {
  winners: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchWinners = createAsyncThunk('winners/fetchAll', async () => {
  const winners = await db.getWinnersWithPrizeNames();
  return winners;
});

export const registerWinner = createAsyncThunk(
  'winners/register',
  async (
    data: {prizeId: number; employeeInfo: string},
    {rejectWithValue},
  ) => {
    try {
      // Check if prize has remaining quantity
      const winnerCount = await db.getWinnerCountByPrize(data.prizeId);
      const prizes = await db.getAllPrizes();
      const prize = prizes.find(p => p.id === data.prizeId);

      if (!prize) {
        return rejectWithValue('獎品不存在');
      }

      if (winnerCount >= prize.total_quantity) {
        return rejectWithValue('此獎品已達登記上限');
      }

      const id = await db.createWinner(data.prizeId, data.employeeInfo);
      const registeredAt = new Date().toISOString();

      return {
        id,
        prize_id: data.prizeId,
        employee_info: data.employeeInfo,
        registered_at: registeredAt,
        prize_name: prize.name,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || '登記失敗');
    }
  },
);

export const removeWinner = createAsyncThunk(
  'winners/remove',
  async (id: number) => {
    await db.deleteWinner(id);
    return id;
  },
);

// Slice
const winnersSlice = createSlice({
  name: 'winners',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // Fetch winners
    builder.addCase(fetchWinners.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchWinners.fulfilled, (state, action) => {
      state.loading = false;
      state.winners = action.payload;
    });
    builder.addCase(fetchWinners.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to fetch winners';
    });

    // Register winner
    builder.addCase(registerWinner.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(registerWinner.fulfilled, (state, action) => {
      state.loading = false;
      state.winners.unshift(action.payload as any);
    });
    builder.addCase(registerWinner.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string || action.error.message || '登記失敗';
    });

    // Remove winner
    builder.addCase(removeWinner.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(removeWinner.fulfilled, (state, action) => {
      state.loading = false;
      state.winners = state.winners.filter(w => w.id !== action.payload);
    });
    builder.addCase(removeWinner.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to remove winner';
    });
  },
});

export default winnersSlice.reducer;
