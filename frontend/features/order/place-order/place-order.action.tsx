import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const placeOrderAction = createAsyncThunk(
  "order/placeOrder",
  async (payload: any, thunkAPI) => {
    try {
      const response = await axios.post("api/orders/place-order", payload);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);
