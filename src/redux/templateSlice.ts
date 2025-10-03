import ConfigService from "@/services/api/config.api";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // dùng localStorage

export interface TemplateState {
  data: object | null;
  loading: boolean;
  error: string | null;
  lastFetched: number | null;
}

const initialState: TemplateState = {
  data: null,
  loading: false,
  error: null,
  lastFetched: null,
};

// Async thunk gọi API
export const fetchTemplateData = createAsyncThunk("template/fetchData", async () => {
  const res = await ConfigService.getTemplate();
  if (!res) throw new Error("err");
  if (!res.data) return null;
  return res.data;
});

const slice = createSlice({
  name: "template",
  initialState,
  reducers: {
    setTemplate(state, action: PayloadAction<object>) {
      state.data = action.payload;
      state.lastFetched = Date.now();
    },
    clearTemplate(state) {
      state.data = null;
      state.lastFetched = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTemplateData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTemplateData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.lastFetched = Date.now();
      })
      .addCase(fetchTemplateData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error fetching template data";
      });
  },
});

export const { setTemplate, clearTemplate } = slice.actions;

// ✅ persist config ngay tại slice
const persistConfig = {
  key: "template",
  storage,
  whitelist: ["data", "lastFetched"], // chỉ lưu cache + timestamp
};

export default persistReducer(persistConfig, slice.reducer);
