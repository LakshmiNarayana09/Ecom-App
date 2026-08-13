
import { Eye, ShoppingCart, Star } from "lucide-react";
import type { Product } from "../types/product";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice"


interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {

  const dispatch = useDispatch();
  
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gray-50 p-6">
        
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize text-gray-700 shadow-sm">
          {product.category}
        </span>

        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5">

        <h2 className="line-clamp-2 min-h-12 text-base font-semibold leading-6 text-gray-900">
          {product.title}
        </h2>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-md bg-yellow-50 px-2 py-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />

            <span className="text-sm font-semibold text-gray-800">
              {product.rating.rate}
            </span>
          </div>

          <span className="text-sm text-gray-500">
            ({product.rating.count} reviews)
          </span>
        </div>

        <div className="mt-4">
          <span className="text-2xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <div className="mt-5 flex gap-2">

          <Link
            to={`/products/${product.id}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 px-3 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600"
          >
            <Eye className="h-4 w-4" />
            Details
          </Link>

          <button
            type="button"
            onClick={() => dispatch(addToCart(product))}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductCard;

