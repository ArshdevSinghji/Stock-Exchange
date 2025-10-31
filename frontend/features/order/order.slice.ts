import { createSlice } from "@reduxjs/toolkit";
import { placeOrderAction } from "./place-order/place-order.action";

interface OrderState {
  isLoading: boolean;
}

const initialState: OrderState = {
  isLoading: false,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(placeOrderAction.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(placeOrderAction.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(placeOrderAction.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

// export const {} = orderSlice.actions;
export default orderSlice.reducer;
