import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star } from "lucide-react";
import useProduct from "../hooks/useProduct";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice"

function ProductDetails() {
  const { id } = useParams();

  const productId = Number(id);

  const { product, loading, error } = useProduct(productId);

  const dispatch = useDispatch();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-gray-600">
          Loading product...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-lg font-medium text-red-600">
          {error || "Product not found"}
        </p>

        <Link
          to="/products"
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        <Link
          to="/products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>

        <div className="grid overflow-hidden rounded-2xl bg-white shadow-sm md:grid-cols-2">

          <div className="flex min-h-[400px] items-center justify-center bg-gray-50 p-8 sm:p-12">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-[400px] w-full object-contain"
            />
          </div>

          <div className="p-6 sm:p-8 lg:p-10">

            <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold capitalize text-blue-600">
              {product.category}
            </span>

            <h1 className="mt-4 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
              {product.title}
            </h1>

            <div className="mt-5 flex items-center gap-3">
              <div className="flex items-center gap-1 rounded-lg bg-yellow-50 px-3 py-2">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />

                <span className="font-semibold text-gray-900">
                  {product.rating.rate}
                </span>
              </div>

              <span className="text-sm text-gray-500">
                {product.rating.count} reviews
              </span>
            </div>

            <p className="mt-6 text-3xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </p>

            <div className="mt-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Description
              </h2>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                {product.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => dispatch(addToCart(product))}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
            >
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;