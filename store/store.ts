import { configureStore } from "@reduxjs/toolkit";
import candidateReducer from "./slices/candidateSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      candidate: candidateReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
