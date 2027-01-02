import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/AuthSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

// Types used by the hooks file
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;