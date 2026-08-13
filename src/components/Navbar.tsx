
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { logout } from "../redux/slices/authSlice";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const cartItems = useSelector(
    (state: RootState) => state.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const dispatch = useDispatch<AppDispatch>();

  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          <NavLink
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
              <ShoppingCart className="h-5 w-5 text-white" />
            </div>

            <span className="text-lg font-bold text-gray-900 sm:text-xl">
              ShopCart
            </span>
          </NavLink>

          <div className="hidden items-center gap-8 md:flex">
            <NavLink
              to="/"
              className={({ isActive }) =>
                    `font-medium transition ${
                    isActive
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`
                }
            >
              Home
            </NavLink>

            <NavLink
                to="/products"
                className={({ isActive }) =>
                    `font-medium transition ${
                    isActive
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`
                }
            >
             Products
            </NavLink>

            <NavLink
              to="/checkout"
              className={({ isActive }) =>
                    `font-medium transition ${
                    isActive
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`
                }
            >
              Checkout
            </NavLink>

            <NavLink
              to="/orders"
              className={({ isActive }) =>
                    `font-medium transition ${
                    isActive
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`
                }
            >
              Orders
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                    `font-medium transition ${
                    isActive
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`
                }
            >
              About
            </NavLink>

            <NavLink
              to="/profile"
              className={({ isActive }) =>
                    `font-medium transition ${
                    isActive
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`
                }
            >
              Profile
            </NavLink>


            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => dispatch(logout())}
                className="font-medium text-gray-700 hover:text-red-600"
              >
                Logout
              </button>
            ) : (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                    `font-medium transition ${
                    isActive
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`
                }
              >
                Login
              </NavLink>
            )}
          </div>

          <div className="hidden md:block">
            <NavLink
              to="/cart"
              className="relative flex items-center rounded-lg p-2 text-gray-700 transition hover:bg-gray-100 hover:text-blue-600"
            >
              <ShoppingCart className="h-6 w-6" />

              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
                {cartCount}
              </span>
            </NavLink>
          </div>

          <div className="flex items-center gap-2 md:hidden">

            <NavLink
              to="/cart"
              onClick={closeMenu}
              className="relative rounded-lg p-2 text-gray-700 hover:bg-gray-100"
            >
              <ShoppingCart className="h-6 w-6" />

              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
                {cartCount}
              </span>
            </NavLink>

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="border-t py-4 md:hidden">
            <div className="flex flex-col gap-2">

              <NavLink
                to="/"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              >
                Home
              </NavLink>

              <NavLink
                to="/products"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              >
                Products
              </NavLink>
              <NavLink
                to="/checkout"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              >
                Checkout
              </NavLink>
              <NavLink
                to="/orders"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              >
                Orders
              </NavLink>

              <NavLink
                to="/about"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              >
                About
              </NavLink>

              <NavLink
                to="/profile"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              >
                Profile
              </NavLink>
              
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;

