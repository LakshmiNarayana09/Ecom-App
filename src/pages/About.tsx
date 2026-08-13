

import {
  Heart,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

function About() {
  const features = [
    {
      icon: ShoppingBag,
      title: "Quality Products",
      description:
        "We make it easy to discover products that combine quality, style, and great value.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description:
        "Enjoy a smooth shopping experience with fast and reliable delivery options.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Shopping",
      description:
        "Your shopping experience is designed with security and simplicity in mind.",
    },
    {
      icon: Users,
      title: "Customer First",
      description:
        "We focus on creating a simple and enjoyable experience for every customer.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">

      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">

          <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 backdrop-blur-sm">
            About Our Store
          </span>

          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Making online shopping
            <span className="block text-blue-200">
              simple and enjoyable.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            We bring products, convenience, and a smooth shopping
            experience together in one place.
          </p>

        </div>
      </section>

      
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 lg:gap-16">

          
          <div className="flex justify-center">
            <div className="flex h-72 w-full max-w-md items-center justify-center rounded-3xl bg-blue-50 sm:h-80">
              <div className="flex h-48 w-48 items-center justify-center rounded-full bg-white shadow-lg sm:h-56 sm:w-56">
                <ShoppingBag className="h-24 w-24 text-blue-600 sm:h-28 sm:w-28" />
              </div>
            </div>
          </div>

          
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Who We Are
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
              Your everyday shopping destination
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Our Ecommerce platform is designed to make online
              shopping straightforward and convenient. From
              discovering products to adding items to your cart,
              every part of the experience is built with simplicity
              in mind.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              We believe shopping should be easy, fast, and enjoyable.
              That's why we focus on clean product discovery,
              intuitive navigation, and a responsive experience across
              mobile, tablet, and desktop devices.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Products
            </Link>
          </div>

        </div>
      </section>

      
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Why Choose Us
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
              Shopping made better
            </h2>

            <p className="mt-4 text-gray-500">
              Everything you need for a simple and comfortable
              online shopping experience.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-gray-200 bg-gray-50 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>

                  <h3 className="mt-5 font-bold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4">

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              10K+
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Products
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              5K+
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Customers
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              24/7
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Support
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              99%
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Satisfaction
            </p>
          </div>

        </div>
      </section>

      
      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gray-900">
          <div className="px-6 py-12 text-center sm:px-10 sm:py-16">

            <Heart className="mx-auto h-10 w-10 text-blue-400" />

            <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
              Ready to start shopping?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-400">
              Explore our collection and discover products that
              fit your style and everyday needs.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Shop Now
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}

export default About;

