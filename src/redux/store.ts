import { configureStore } from "@reduxjs/toolkit";

// Keep the store available to the application even when no reducer slices are
// currently present in the working tree.
const rootReducer = (state: Record<string, never> = {}) => state;

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
