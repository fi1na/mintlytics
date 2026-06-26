import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Role } from "../constants/roles";

export interface OnCallEngineer {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
}

export interface EscalationPolicy {
  firstResponseMins: number;
  secondResponseMins: number;
  autoCallEnabled: boolean;
  autoEscalate: boolean;
}

export interface NotificationPrefs {
  toastCritical: boolean;
  toastWarning: boolean;
  toastInfo: boolean;
  emailOnCritical: boolean;
}

interface SettingsState {
  engineers: OnCallEngineer[];
  escalationPolicy: EscalationPolicy;
  notificationPrefs: NotificationPrefs;
}

const initialState: SettingsState = {
  engineers: [
    {
      id: "1",
      name: "Alice Kumar",
      email: "alice@mintlytics.io",
      phone: "+91-9000000001",
      role: "primary",
    },
    {
      id: "2",
      name: "Bob Sharma",
      email: "bob@mintlytics.io",
      phone: "+91-9000000002",
      role: "secondary",
    },
    {
      id: "3",
      name: "Carol Singh",
      email: "carol@mintlytics.io",
      phone: "+91-9000000003",
      role: "manager",
    },
  ],
  escalationPolicy: {
    firstResponseMins: 15,
    secondResponseMins: 30,
    autoCallEnabled: true,
    autoEscalate: true,
  },
  notificationPrefs: {
    toastCritical: true,
    toastWarning: true,
    toastInfo: false,
    emailOnCritical: true,
  },
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    addEngineer(state, action: PayloadAction<OnCallEngineer>) {
      state.engineers.push(action.payload);
    },
    removeEngineer(state, action: PayloadAction<string>) {
      state.engineers = state.engineers.filter((e) => e.id !== action.payload);
    },
    updateEngineer(state, action: PayloadAction<OnCallEngineer>) {
      const idx = state.engineers.findIndex((e) => e.id === action.payload.id);
      if (idx !== -1) state.engineers[idx] = action.payload;
    },
    updateEscalationPolicy(
      state,
      action: PayloadAction<Partial<EscalationPolicy>>,
    ) {
      state.escalationPolicy = { ...state.escalationPolicy, ...action.payload };
    },
    updateNotificationPrefs(
      state,
      action: PayloadAction<Partial<NotificationPrefs>>,
    ) {
      state.notificationPrefs = {
        ...state.notificationPrefs,
        ...action.payload,
      };
    },
  },
});

export const {
  addEngineer,
  removeEngineer,
  updateEngineer,
  updateEscalationPolicy,
  updateNotificationPrefs,
} = settingsSlice.actions;

export default settingsSlice.reducer;
