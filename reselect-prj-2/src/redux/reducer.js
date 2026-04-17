import { combineReducers } from "redux";
import { counterReducer } from "./counter/counterReducer";
import { productsReducer } from "./products/productsSlice";

export const rootReducer = combineReducers({
  counter: counterReducer,
  products: productsReducer,
});
