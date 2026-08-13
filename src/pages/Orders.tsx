
import { Package, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

function Orders() {
  const orders = useSelector(
    (state: RootState) => state.orders.orders
  );

  if (orders.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl bg-white px-6 py-14 text-center shadow-sm">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
            <Package className="h-10 w-10 text-blue-600" />
          </div>

          <h1 className="mt-6 text-2xl font-bold text-gray-900">
            No orders yet
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            You haven't placed any orders yet. Start shopping
            and your orders will appear here.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <ShoppingBag className="h-5 w-5" />
            Start Shopping
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            My Orders
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Track and review your previous orders.
          </p>
        </div>

        <div className="mt-8 space-y-5">

          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
            >

              <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <p className="text-xs text-gray-500">
                    Order ID
                  </p>

                  <h2 className="mt-1 font-bold text-gray-900">
                    {order.id}
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-5 sm:justify-end">

                  <div>
                    <p className="text-xs text-gray-500">
                      Total
                    </p>

                    <p className="mt-1 font-bold text-gray-900">
                      ${order.total.toFixed(2)}
                    </p>
                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    {order.status}
                  </span>

                </div>
              </div>

              <div className="mt-5 space-y-4">

                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4"
                  >
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-50 p-2">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-sm font-semibold text-gray-800">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}

              </div>

              <div className="mt-5 border-t pt-5">
                <p className="text-sm font-semibold text-gray-800">
                  Delivery Address
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  {order.shippingAddress.firstName}{" "}
                  {order.shippingAddress.lastName},{" "}
                  {order.shippingAddress.address},{" "}
                  {order.shippingAddress.city},{" "}
                  {order.shippingAddress.state} -{" "}
                  {order.shippingAddress.postalCode}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </main>
  );
}

export default Orders;

