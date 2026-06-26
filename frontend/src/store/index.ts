import { configureStore } from "@reduxjs/toolkit";
import anomalyReducer from "./anomalySlice";
import servicesReducer from "./servicesSlice";
import statsReducer from "./statsSlice";
import settingsReducer from "./settingsSlice";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: {
    anomalies: anomalyReducer,
    services: servicesReducer,
    stats: statsReducer,
    settings: settingsReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
