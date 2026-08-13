
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface FilterState {
  search: string;
  category: string;
  maxPrice: number;
  rating: number;
  sortBy: "default" | "price-low" | "price-high";
}

const initialState: FilterState = {
  search: "",
  category: "all",
  maxPrice: 1000,
  rating: 0,
  sortBy: "default",
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },

    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
    },

    setMaxPrice: (state, action: PayloadAction<number>) => {
      state.maxPrice = action.payload;
    },

    setRating: (state, action: PayloadAction<number>) => {
      state.rating = action.payload;
    },

    setSortBy: (
      state,
      action: PayloadAction<
        "default" | "price-low" | "price-high"
      >
    ) => {
      state.sortBy = action.payload;
    },

    clearFilters: (state) => {
      state.search = "";
      state.category = "all";
      state.maxPrice = 1000;
      state.rating = 0;
      state.sortBy = "default";
    },
  },
});

export const {
  setSearch,
  setCategory,
  setMaxPrice,
  setRating,
  setSortBy,
  clearFilters,
} = filterSlice.actions;

export default filterSlice.reducer;