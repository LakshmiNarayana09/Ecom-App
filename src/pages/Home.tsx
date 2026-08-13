
import { ArrowRight, ShieldCheck, Truck, Headphones } from "lucide-react";
import { Link } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";

function Home() {
  const { products, loading, error } = useProducts();

  const featuredProducts = products.slice(0, 4);

  const categories = [
    {
      name: "Electronics",
      image:
        "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png",
    },
    {
      name: "Jewelery",
      image:
        "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
    },
    {
      name: "Men's Clothing",
      image:
        "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    },
    {
      name: "Women's Clothing",
      image:
        "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png",
    },
  ];

  return (
    <main className="bg-gray-50">

      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
        <div className="mx-auto grid min-h-[520px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8">

          <div className="text-center md:text-left">
            <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
              New Collection 2026
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Shop smarter.
              <span className="block text-blue-200">
                Live better.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-blue-100 sm:text-lg md:mx-0">
              Discover quality products at great prices. Explore our
              collection and find everything you need in one place.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Shop Now
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Products
              </Link>
            </div>
          </div>

          <div className="hidden md:flex md:justify-center">
            <div className="relative flex h-80 w-80 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm lg:h-96 lg:w-96">
              <div className="flex h-64 w-64 items-center justify-center rounded-full bg-white/10 lg:h-80 lg:w-80">
                <span className="text-7xl lg:text-8xl">
                  🛍️
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="border-b bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">

          <div className="flex items-center gap-4 px-4 py-6 md:px-6">
            <Truck className="h-8 w-8 shrink-0 text-blue-600" />

            <div>
              <h3 className="font-semibold text-gray-900">
                Fast Delivery
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Quick and reliable delivery
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 px-4 py-6 md:px-6">
            <ShieldCheck className="h-8 w-8 shrink-0 text-blue-600" />

            <div>
              <h3 className="font-semibold text-gray-900">
                Secure Shopping
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Safe and secure checkout
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 px-4 py-6 md:px-6">
            <Headphones className="h-8 w-8 shrink-0 text-blue-600" />

            <div>
              <h3 className="font-semibold text-gray-900">
                Customer Support
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                We're here whenever you need
              </p>
            </div>
          </div>

        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Shop by category
              </p>

              <h2 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                Explore Categories
              </h2>
            </div>

            <Link
              to="/products"
              className="hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:flex"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to="/products"
                className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-40 items-center justify-center bg-gray-50 p-5 sm:h-48">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-semibold capitalize text-gray-900 sm:text-base">
                    {category.name}
                  </h3>

                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                    Shop now
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Top picks
              </p>

              <h2 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                Featured Products
              </h2>
            </div>

            <Link
              to="/products"
              className="hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:flex"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading && (
            <div className="py-16 text-center text-gray-500">
              Loading products...
            </div>
          )}

          {error && (
            <div className="py-16 text-center text-red-500">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          )}

        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gray-900">
          <div className="grid items-center gap-8 px-6 py-12 sm:px-10 md:grid-cols-2 lg:px-16">

            <div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                Limited Offer
              </span>

              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                Find something you'll love.
              </h2>

              <p className="mt-4 max-w-lg leading-7 text-gray-400">
                Browse our collection and discover products selected
                for quality, style, and value.
              </p>

              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Start Shopping
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="hidden justify-center md:flex">
              <div className="flex h-52 w-52 items-center justify-center rounded-full bg-white/5 text-8xl">
                🛒
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;

