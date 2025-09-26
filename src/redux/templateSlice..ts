import ConfigService from "@/services/api/config.api";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export interface TemplateState {
  data: object;
  loading: boolean;
  error: string | null;
}

const initialState: TemplateState = {
  data: {},
  loading: false,
  error: null,
};

// Async thunk để fetch API
export const fetchTemplateData = createAsyncThunk("template/fetchData", async () => {
  const res = await ConfigService.getTemplate(); // đổi thành endpoint của bạn
  if (!res) throw "err";
  return res.data;
});

const templateSlice = createSlice({
  name: "template",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTemplateData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTemplateData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchTemplateData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error fetching template data";
      });
  },
});

export default templateSlice.reducer;
