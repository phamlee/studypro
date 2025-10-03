import { configureStore } from "@reduxjs/toolkit";
import { persistedAuthReducer } from "@/redux/authSlice";
import { persistStore } from "redux-persist";
import { combineReducers } from "redux";
import templateReducer from "@/redux/templateSlice";

// RootState interface
export interface ReduxState {
  auth: ReturnType<typeof persistedAuthReducer>;
  template: ReturnType<typeof templateReducer>;
}

// Root reducer
const rootReducer = combineReducers({
  auth: persistedAuthReducer,
  template: templateReducer,
});

// ✅ Singleton pattern: đảm bảo store chỉ tạo 1 lần
let _store: ReturnType<typeof makeStore> | undefined;
let _persistor: ReturnType<typeof persistStore> | undefined;

function makeStore() {
  return configureStore({
    reducer: rootReducer,
    preloadedState: {},
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
}

if (!_store) {
  _store = makeStore();
  _persistor = persistStore(_store);
}

export const store = _store!;
export const persistor = _persistor!;

// Type helpers
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
