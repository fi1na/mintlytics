import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type UserRole = "admin" | "viewer";

export interface AuthUser {
  username: string;
  role: UserRole;
  fullName: string;
  avatarInitials: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  error: null,
};

// Mock credentials — replace with real JWT later
const MOCK_USERS: Record<string, AuthUser & { password: string }> = {
  admin: {
    username: "admin",
    password: "mintlytics@123",
    role: "admin",
    fullName: "Alice Kumar",
    avatarInitials: "AK",
  },
  viewer: {
    username: "viewer",
    password: "viewer@123",
    role: "viewer",
    fullName: "Bob Sharma",
    avatarInitials: "BS",
  },
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(
      state,
      action: PayloadAction<{ username: string; password: string }>,
    ) {
      const { username, password } = action.payload;
      const match = MOCK_USERS[username];

      if (!match || match.password !== password) {
        state.error = "Invalid username or password";
        state.isAuthenticated = false;
        state.user = null;
        return;
      }

      state.isAuthenticated = true;
      state.error = null;
      state.user = {
        username: match.username,
        role: match.role,
        fullName: match.fullName,
        avatarInitials: match.avatarInitials,
      };
    },

    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },

    clearError(state) {
      state.error = null;
    },
  },
});

export const { login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
