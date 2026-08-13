

import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../redux/slices/cartSlice";

function Cart() {
  const dispatch = useDispatch<AppDispatch>();

  const cartItems = useSelector(
    (state: RootState) => state.cart.items
  );

  
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 10;

  const total = subtotal + shipping;

  
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center justify-center rounded-2xl bg-white px-6 py-16 text-center shadow-sm">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
            <ShoppingBag className="h-10 w-10 text-blue-600" />
          </div>

          <h1 className="mt-6 text-2xl font-bold text-gray-900">
            Your cart is empty
          </h1>

          <p className="mt-2 max-w-md text-gray-500">
            Looks like you haven't added anything to your cart yet.
            Explore our products and find something you love.
          </p>

          <Link
            to="/products"
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Shopping Cart
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            {cartItems.length}{" "}
            {cartItems.length === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">

          <div className="space-y-4">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex gap-4">

                  
                  <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-gray-50 p-3 sm:h-36 sm:w-36">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  
                  <div className="flex min-w-0 flex-1 flex-col">

                    <div className="flex justify-between gap-3">
                      <div>
                        <h2 className="line-clamp-2 text-sm font-semibold text-gray-900 sm:text-base">
                          {item.title}
                        </h2>

                        <p className="mt-1 text-xs capitalize text-gray-500">
                          {item.category}
                        </p>
                      </div>

                      
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(removeFromCart(item.id))
                        }
                        className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                        aria-label="Remove product"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>

                    
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-4">

                      
                      <div>
                        <p className="mb-1 text-xs text-gray-500">
                          Quantity
                        </p>

                        <div className="flex items-center rounded-lg border border-gray-200">
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(decreaseQuantity(item.id))
                            }
                            className="p-2 text-gray-600 transition hover:bg-gray-50"
                          >
                            <Minus className="h-4 w-4" />
                          </button>

                          <span className="min-w-8 text-center text-sm font-semibold text-gray-900">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              dispatch(increaseQuantity(item.id))
                            }
                            className="p-2 text-gray-600 transition hover:bg-gray-50"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      
                      <div className="text-right">
                        <p className="text-xs text-gray-500">
                          ${item.price.toFixed(2)} each
                        </p>

                        <p className="mt-1 text-lg font-bold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            ))}

           
            <Link
              to="/products"
              className="inline-block text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              ← Continue Shopping
            </Link>
          </div>

          
          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

            <h2 className="text-lg font-bold text-gray-900">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Subtotal
                </span>

                <span className="font-medium text-gray-900">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Shipping
                </span>

                <span className="font-medium text-gray-900">
                  {shipping === 0
                    ? "Free"
                    : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-900">
                    Total
                  </span>

                  <span className="text-xl font-bold text-gray-900">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

            </div>

            <Link
              to="/checkout"
              className="mt-6 block w-full rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
            >
              Proceed to Checkout
            </Link>

            <p className="mt-4 text-center text-xs text-gray-500">
              Secure checkout • Easy returns
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Cart;

