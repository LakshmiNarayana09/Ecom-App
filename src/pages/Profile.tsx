
import {
  Mail,
  MapPin,
  Phone,
  User,
  LogOut,
  ShoppingBag,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import type { AppDispatch, RootState } from "../redux/store";
import { logout } from "../redux/slices/authSlice";

import useUser from "../hooks/useUser";
import { getUserIdFromToken } from "../utils/decodeToken";

function Profile() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const token = useSelector(
    (state: RootState) => state.auth.token
  );

  const orders = useSelector(
    (state: RootState) => state.orders.orders
  );

  const userId = token
    ? getUserIdFromToken(token)
    : null;

  const {
    user,
    loading,
    error,
  } = useUser(userId);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />

          <p className="mt-4 text-sm text-gray-500">
            Loading profile...
          </p>
        </div>
      </main>
    );
  }

  if (error || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-gray-900">
            Unable to load profile
          </h1>

          <p className="mt-2 text-sm text-red-500">
            {error || "User details not found"}
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Go Home
          </button>
        </div>
      </main>
    );
  }

  const fullName = `${user.name.firstname} ${user.name.lastname}`;

  const location = `${user.address.city}, ${user.address.zipcode}`;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your account and view your activity.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">

          <section className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            <div className="flex flex-col items-center text-center">

              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
                <User className="h-12 w-12 text-blue-600" />
              </div>

              <h2 className="mt-4 text-xl font-bold capitalize text-gray-900">
                {fullName}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                @{user.username}
              </p>

            </div>

            <div className="mt-6 border-t pt-5">

              <Link
                to="/orders"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                <ShoppingBag className="h-5 w-5 text-blue-600" />

                My Orders

                <span className="ml-auto rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-600">
                  {orders.length}
                </span>
              </Link>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                <LogOut className="h-5 w-5" />
                Logout
              </button>

            </div>
          </section>

          <div className="space-y-6">

            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

              <h2 className="text-lg font-bold text-gray-900">
                Personal Information
              </h2>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">

                <div className="flex items-start gap-3">

                  <div className="rounded-lg bg-blue-50 p-2">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Full Name
                    </p>

                    <p className="mt-1 font-medium capitalize text-gray-900">
                      {fullName}
                    </p>
                  </div>

                </div>

                <div className="flex items-start gap-3">

                  <div className="rounded-lg bg-blue-50 p-2">
                    <Mail className="h-5 w-5 text-blue-600" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-500">
                      Email
                    </p>

                    <p className="mt-1 break-all font-medium text-gray-900">
                      {user.email}
                    </p>
                  </div>

                </div>

                <div className="flex items-start gap-3">

                  <div className="rounded-lg bg-blue-50 p-2">
                    <Phone className="h-5 w-5 text-blue-600" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Phone
                    </p>

                    <p className="mt-1 font-medium text-gray-900">
                      {user.phone}
                    </p>
                  </div>

                </div>

                <div className="flex items-start gap-3">

                  <div className="rounded-lg bg-blue-50 p-2">
                    <MapPin className="h-5 w-5 text-blue-600" />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Location
                    </p>

                    <p className="mt-1 font-medium capitalize text-gray-900">
                      {location}
                    </p>
                  </div>

                </div>

              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

              <h2 className="text-lg font-bold text-gray-900">
                Address
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">

                <div>
                  <p className="text-xs text-gray-500">
                    Street
                  </p>

                  <p className="mt-1 font-medium capitalize text-gray-900">
                    {user.address.number},{" "}
                    {user.address.street}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    City
                  </p>

                  <p className="mt-1 font-medium capitalize text-gray-900">
                    {user.address.city}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Zip Code
                  </p>

                  <p className="mt-1 font-medium text-gray-900">
                    {user.address.zipcode}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Phone
                  </p>

                  <p className="mt-1 font-medium text-gray-900">
                    {user.phone}
                  </p>
                </div>

              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

              <h2 className="text-lg font-bold text-gray-900">
                Account Information
              </h2>

              <div className="mt-5 space-y-4">

                <div className="flex items-center justify-between border-b pb-4">

                  <span className="text-sm text-gray-500">
                    Account Status
                  </span>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    Active
                  </span>

                </div>

                <div className="flex items-center justify-between border-b pb-4">

                  <span className="text-sm text-gray-500">
                    Total Orders
                  </span>

                  <span className="font-semibold text-gray-900">
                    {orders.length}
                  </span>

                </div>

                <div className="flex items-center justify-between border-b pb-4">

                  <span className="text-sm text-gray-500">
                    Username
                  </span>

                  <span className="font-medium text-gray-900">
                    @{user.username}
                  </span>

                </div>

                <div className="flex items-center justify-between">

                  <span className="text-sm text-gray-500">
                    Authentication
                  </span>

                  <span className="text-sm font-medium text-green-600">
                    JWT Authenticated
                  </span>

                </div>

              </div>
            </section>

          </div>
        </div>
      </div>
    </main>
  );
}

export default Profile;

