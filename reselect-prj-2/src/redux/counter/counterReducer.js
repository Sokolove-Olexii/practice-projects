import { minusAction, plusAction, quantityAction } from "./counterActions";
import { createReducer } from "@reduxjs/toolkit";

const defaultState = 1;

export const counterReducer = createReducer(defaultState, (builder) => {
  builder
    .addCase(plusAction, (state) => state + 1)
    .addCase(minusAction, (state) => state - 1)
    .addCase(quantityAction, (_, action) => action.payload);
});
