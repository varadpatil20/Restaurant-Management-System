import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface DispatchEntry {
  partner: { name: string; phone: string };
  status: string;
  assignedAt: string;
}

interface OrderState {
  // Maps orderId → dispatch info — persisted so TrackOrder survives refresh
  dispatches: Record<string, DispatchEntry>;
  // Last tracked order ID — restored on refresh
  lastTrackedOrderId: string | null;
}

const initialState: OrderState = {
  dispatches: {},
  lastTrackedOrderId: null,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    // Admin assigns a driver — updates global state + TrackOrder reads it
    assignDriver(state, action: PayloadAction<{ orderId: string; entry: DispatchEntry }>) {
      state.dispatches[action.payload.orderId] = action.payload.entry;
    },
    // Customer sets the order they're tracking — survives page refresh
    setLastTrackedOrder(state, action: PayloadAction<string>) {
      state.lastTrackedOrderId = action.payload;
    },
    clearDispatch(state, action: PayloadAction<string>) {
      delete state.dispatches[action.payload];
    },
  },
});

export const { assignDriver, setLastTrackedOrder, clearDispatch } = orderSlice.actions;
export default orderSlice.reducer;
