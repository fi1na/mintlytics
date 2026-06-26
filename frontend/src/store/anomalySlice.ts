import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Anomaly } from "../data/mockData";
import { MOCK_ANOMALIES } from "../data/mockData";

export const fetchAnomalies = createAsyncThunk(
  "anomalies/fetchAll",
  async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/anomalies`,
      );
      if (!res.ok) throw new Error("API unavailable");
      return (await res.json()) as Anomaly[];
    } catch {
      return MOCK_ANOMALIES;
    }
  },
);

interface AnomalyState {
  items: Anomaly[];
  filteredItems: Anomaly[];
  severityFilter: string;
  searchQuery: string;
  loading: boolean;
  totalLogs: number;
  avgLatency: string;
}

const initialState: AnomalyState = {
  items: [],
  filteredItems: [],
  severityFilter: "all",
  searchQuery: "",
  loading: false,
  totalLogs: 1284400,
  avgLatency: "38ms",
};

function applyFilters(
  items: Anomaly[],
  severity: string,
  search: string,
): Anomaly[] {
  return items.filter((a) => {
    const matchSeverity = severity === "all" || a.severity === severity;
    const matchSearch =
      !search ||
      a.service.toLowerCase().includes(search.toLowerCase()) ||
      a.message.toLowerCase().includes(search.toLowerCase());
    return matchSeverity && matchSearch;
  });
}

const anomalySlice = createSlice({
  name: "anomalies",
  initialState,
  reducers: {
    addLiveAnomaly(state, action: PayloadAction<Anomaly>) {
      state.items.unshift(action.payload);
      state.filteredItems = applyFilters(
        state.items,
        state.severityFilter,
        state.searchQuery,
      );
    },

    setSeverityFilter(state, action: PayloadAction<string>) {
      state.severityFilter = action.payload;
      state.filteredItems = applyFilters(
        state.items,
        action.payload,
        state.searchQuery,
      );
    },

    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.filteredItems = applyFilters(
        state.items,
        state.severityFilter,
        action.payload,
      );
    },

    acknowledgeAnomaly(
      state,
      action: PayloadAction<{ id: string; by: string }>,
    ) {
      const anomaly = state.items.find((a) => a.id === action.payload.id);
      if (anomaly) {
        anomaly.status = "ACKNOWLEDGED";
        anomaly.acknowledgedBy = action.payload.by;
        anomaly.acknowledgedAt = new Date().toLocaleTimeString();
      }
      state.filteredItems = applyFilters(
        state.items,
        state.severityFilter,
        state.searchQuery,
      );
    },

    resolveAnomaly(state, action: PayloadAction<{ id: string; by: string }>) {
      const anomaly = state.items.find((a) => a.id === action.payload.id);
      if (anomaly) {
        anomaly.status = "RESOLVED";
        anomaly.resolvedBy = action.payload.by;
        anomaly.resolvedAt = new Date().toLocaleTimeString();
      }
      state.filteredItems = applyFilters(
        state.items,
        state.severityFilter,
        state.searchQuery,
      );
    },

    addNoteToAnomaly(
      state,
      action: PayloadAction<{ id: string; note: string }>,
    ) {
      const anomaly = state.items.find((a) => a.id === action.payload.id);
      if (anomaly) anomaly.notes = action.payload.note;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnomalies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAnomalies.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = applyFilters(
          action.payload,
          state.severityFilter,
          state.searchQuery,
        );
      })
      .addCase(fetchAnomalies.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const {
  addLiveAnomaly,
  setSeverityFilter,
  setSearchQuery,
  acknowledgeAnomaly,
  resolveAnomaly,
  addNoteToAnomaly,
} = anomalySlice.actions;

export default anomalySlice.reducer;
