import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // uses localStorage

import cartReducer from './cartSlice';
import orderReducer from './orderSlice';

// ── Persist config ─────────────────────────────────────────
// Both slices are persisted to localStorage automatically.
// This replaces all manual localStorage.setItem / getItem calls.
const persistConfig = {
  key: 'foodizzz_prod_v1', // localStorage key: "persist:foodizzz_prod_v1"
  storage,
  whitelist: ['cart', 'orders'], // only persist these slices
};

const rootReducer = combineReducers({
  cart: cartReducer,
  orders: orderReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Required: ignore redux-persist action types in serializability check
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

// ── TypeScript helpers ─────────────────────────────────────
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
