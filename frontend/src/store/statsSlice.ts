import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { CHART_DATA, TYPE_DATA } from "../data/mockData";

interface StatsState {
  totalLogs: number;
  avgLatency: string;
  p99Latency: string;
  logsDelta: string;
  chartData: { hour: string; critical: number; warning: number }[];
  typeData: { name: string; val: number; color: string }[];
  loading: boolean;
}

const initialState: StatsState = {
  totalLogs: 1284400,
  avgLatency: "38ms",
  p99Latency: "91ms",
  logsDelta: "+12% vs yesterday",
  chartData: CHART_DATA,
  typeData: TYPE_DATA,
  loading: false,
};

export const fetchStats = createAsyncThunk(
  "stats/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/stats`);
      if (!res.ok) throw new Error("API unavailable");
      return await res.json();
    } catch {
      // fallback to mock values when backend is not running
      return initialState;
    }
  },
);

const statsSlice = createSlice({
  name: "stats",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStats.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.loading = false;
        state.totalLogs = action.payload.totalLogs;
        state.avgLatency = action.payload.avgLatency;
        state.p99Latency = action.payload.p99Latency;
        state.logsDelta = action.payload.logsDelta;
        state.chartData = action.payload.chartData;
        state.typeData = action.payload.typeData;
      })
      .addCase(fetchStats.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default statsSlice.reducer;
