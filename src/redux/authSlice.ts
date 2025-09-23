import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

export interface UserData {
  id: string;
  name: string;
  email: string;
  token?: string;
}
interface AuthState {
  user: UserData | null;
  token?: string;
}

const initialState: AuthState = {
  user: null,
  token: undefined,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    reset: () => initialState,
    setUser: (state, action: PayloadAction<UserData>) => {
      const { token, ...user } = action.payload;
      state.user = user;
      state.token = token;
    },
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
});
const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["user"], // chỉ persist user, không persist accessToken
};

// Persisted reducer
export const persistedAuthReducer = persistReducer(authPersistConfig, authSlice.reducer);

export const { setUser, clearUser, reset, setAccessToken } = authSlice.actions;
export default authSlice.reducer;
