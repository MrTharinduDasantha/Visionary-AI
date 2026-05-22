import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { creditAPI } from "../../api/credit.api";

export const fetchBalance = createAsyncThunk("credit/balance", async () => {
  const { data } = await creditAPI.getBalance();
  return data.data.credits;
});

export const fetchTransactions = createAsyncThunk(
  "credit/transactions",
  async (params = {}) => {
    const { data } = await creditAPI.getTransactions(params);
    return data.data; // { transactions, summary, pagination }
  },
);

const creditSlice = createSlice({
  name: "credit",
  initialState: {
    balance: 0,
    transactions: [],
    summary: { totalEarned: 0, totalSpent: 0 },
    pagination: null,
    isLoading: false,
  },
  reducers: {
    setBalance: (state, action) => {
      state.balance = action.payload;
    },
    // Optimistic local deduction immediately after a generation
    deductLocal: (state, action) => {
      state.balance = Math.max(0, state.balance - action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBalance.fulfilled, (state, action) => {
        state.balance = action.payload;
      })
      .addCase(fetchTransactions.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.transactions = action.payload.transactions;
        state.summary = action.payload.summary;
        state.pagination = action.payload.pagination;
        state.isLoading = false;
      })
      .addCase(fetchTransactions.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { setBalance, deductLocal } = creditSlice.actions;
export default creditSlice.reducer;
