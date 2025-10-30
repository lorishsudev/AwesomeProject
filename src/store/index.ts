import {configureStore} from '@reduxjs/toolkit';
import prizesReducer from './slices/prizesSlice';
import winnersReducer from './slices/winnersSlice';

export const store = configureStore({
  reducer: {
    prizes: prizesReducer,
    winners: winnersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
