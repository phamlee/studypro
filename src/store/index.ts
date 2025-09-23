import { configureStore } from "@reduxjs/toolkit";
import { persistedAuthReducer } from "@/redux/authSlice";
import { persistStore } from "redux-persist";
import { combineReducers } from "redux";

export interface reduxState {
  auth: ReturnType<typeof persistedAuthReducer>;
  // template: ReturnType<typeof templateReducer>;
}
const rootReducer = combineReducers({
  auth: persistedAuthReducer,
});

// Store
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// PersistorStore
export const persistor = persistStore(store);

// Type helpers
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
