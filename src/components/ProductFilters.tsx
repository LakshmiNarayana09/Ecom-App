
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";
import {
  clearFilters,
  setCategory,
  setMaxPrice,
  setRating,
  setSearch,
  setSortBy,
} from "../redux/slices/filterSlice";
function ProductFilters() {
  const dispatch = useDispatch<AppDispatch>();

  const {
    search,
    category,
    maxPrice,
    rating,
    sortBy,
  } = useSelector(
    (state: RootState) => state.filter
  );

  const categories = [
    "all",
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];

  return (
    <aside className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-gray-700" />

          <h2 className="font-bold text-gray-900">
            Filters
          </h2>
        </div>

        <button
          type="button"
          onClick={() => dispatch(clearFilters())}
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Clear All
        </button>
      </div>

      <div className="mt-6">
        <label className="text-sm font-semibold text-gray-800">
          Search
        </label>

        <div className="relative mt-2">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) =>
              dispatch(setSearch(e.target.value))
            }
            placeholder="Search products..."
            className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="mt-6">
        <label className="text-sm font-semibold text-gray-800">
          Category
        </label>

        <div className="mt-3 space-y-2">
          {categories.map((item) => (
            <label
              key={item}
              className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
            >
              <input
                type="radio"
                name="category"
                value={item}
                checked={category === item}
                onChange={(e) =>
                  dispatch(setCategory(e.target.value))
                }
                className="h-4 w-4 accent-blue-600"
              />

              <span className="capitalize">
                {item}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-800">
            Maximum Price
          </label>

          <span className="text-sm font-bold text-blue-600">
            ${maxPrice}
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="1000"
          step="10"
          value={maxPrice}
          onChange={(e) =>
            dispatch(setMaxPrice(Number(e.target.value)))
          }
          className="mt-4 w-full accent-blue-600"
        />

        <div className="mt-1 flex justify-between text-xs text-gray-400">
          <span>$0</span>
          <span>$1000</span>
        </div>
      </div>
      
      <div className="mt-6">
        <label
          htmlFor="sort"
          className="mb-2 block text-sm font-semibold text-gray-800"
        >
          Sort By
        </label>

        <select
          id="sort"
          value={sortBy}
          onChange={(e) =>
            dispatch(
              setSortBy(
                e.target.value as
                  | "default"
                  | "price-low"
                  | "price-high"
              )
            )
          }
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="default">
            Default
          </option>

          <option value="price-low">
            Price: Low to High
          </option>

          <option value="price-high">
            Price: High to Low
          </option>
        </select>
      </div>

      <div className="mt-6">
        <label className="text-sm font-semibold text-gray-800">
          Rating
        </label>

        <div className="mt-3 space-y-2">
          {[4, 3, 2, 1].map((value) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-3"
            >
              <input
                type="radio"
                name="rating"
                checked={rating === value}
                onChange={() => dispatch(setRating(value))}
                className="h-4 w-4 accent-blue-600"
              />

              <span className="text-sm text-gray-600">
                {"⭐".repeat(value)} & up
              </span>
            </label>
          ))}
        </div>
      </div>

      {(search ||
        category !== "all" ||
        maxPrice < 1000 ||
        rating > 0) && (
        <div className="mt-6 border-t pt-5">
          <div className="flex flex-wrap gap-2">

            {search && (
              <span className="flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                Search: {search}

                <X className="h-3 w-3" />
              </span>
            )}

            {category !== "all" && (
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize text-gray-700">
                {category}
              </span>
            )}

            {rating > 0 && (
              <span className="rounded-full bg-yellow-50 px-3 py-1 text-xs font-medium text-yellow-700">
                {rating}★ & up
              </span>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}

export default ProductFilters;

