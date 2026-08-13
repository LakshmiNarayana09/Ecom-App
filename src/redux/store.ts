import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import filterReducer from "./slices/filterSlice"
import authReducer from "./slices/authSlice"
import ordersReducer from "./slices/orderSlice"

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    filter: filterReducer,
    auth: authReducer,
    orders: ordersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;