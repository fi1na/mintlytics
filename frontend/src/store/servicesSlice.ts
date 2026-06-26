import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { ServiceHealth } from "../data/mockData";
import { MOCK_SERVICES } from "../data/mockData";

// ── Async thunk: fetch service health from REST API ──
export const fetchServices = createAsyncThunk(
  "services/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/services`,
      );
      if (!res.ok) throw new Error("API unavailable");
      return (await res.json()) as ServiceHealth[];
    } catch {
      // fallback to mock data when backend is not running
      return MOCK_SERVICES;
    }
  },
);

interface ServicesState {
  items: ServiceHealth[];
  loading: boolean;
}

const initialState: ServicesState = {
  items: [],
  loading: false,
};

const servicesSlice = createSlice({
  name: "services",
  initialState,
  reducers: {
    // called when WebSocket pushes a health update for a service
    updateServiceHealth(
      state,
      action: PayloadAction<{ name: string; health: number; latency: string }>,
    ) {
      const svc = state.items.find((s) => s.name === action.payload.name);
      if (svc) {
        svc.health = action.payload.health;
        svc.latency = action.payload.latency;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchServices.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchServices.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { updateServiceHealth } = servicesSlice.actions;
export default servicesSlice.reducer;
