import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

export interface UserData {
  username: string;
  accessToken?: string;
  _id: string;
  image: string;
  email: string;
}
export interface AuthState {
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
      const { accessToken, ...user } = action.payload;
      state.user = user;
      state.token = accessToken;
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
  whitelist: ["user", "token"], // chỉ persist user, không persist accessToken
};

// Persisted reducer
export const persistedAuthReducer = persistReducer(authPersistConfig, authSlice.reducer);

export const { setUser, clearUser, reset, setAccessToken } = authSlice.actions;
export default authSlice.reducer;
