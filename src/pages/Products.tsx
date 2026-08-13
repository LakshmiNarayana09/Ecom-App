
import { useMemo } from "react";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import useProducts from "../hooks/useProducts";
import type { RootState } from "../redux/store";

function Products() {
  const { products, loading, error } = useProducts();

  const { search, category, maxPrice, rating,sortBy } = useSelector(
    (state: RootState) => state.filter
  );

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "all" ||
        product.category === category;

      const matchesPrice =
        product.price <= maxPrice;

      const matchesRating =
        rating === 0 ||
        product.rating.rate >= rating;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPrice &&
        matchesRating
      );
    });

    // Sort after filtering
    if (sortBy === "price-low") {
      return [...filtered].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sortBy === "price-high") {
      return [...filtered].sort(
        (a, b) => b.price - a.price
      );
    }

    return filtered;
  }, [
    products,
    search,
    category,
    maxPrice,
    rating,
    sortBy,
  ]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            All Products
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Discover products you'll love.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">

          <ProductFilters />

          <section>
            {loading && (
              <div className="py-20 text-center text-gray-500">
                Loading products...
              </div>
            )}

            {error && (
              <div className="py-20 text-center text-red-500">
                {error}
              </div>
            )}

            {!loading && !error && (
              <>
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    {filteredProducts.length} products found
                  </p>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
                    <h2 className="text-xl font-bold text-gray-900">
                      No products found
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                      Try changing your search or filters.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </section>

        </div>
      </div>
    </main>
  );
}

export default Products;

