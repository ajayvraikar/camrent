import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
           <Link href="/">
            <h1 className="text-xl font-bold text-indigo-600 cursor-pointer">
              📸 CamRent
            </h1>
          </Link>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a className="hover:text-indigo-600" href="#">Rent</a>
            <a className="hover:text-indigo-600" href="#">Buy</a>
            <a className="hover:text-indigo-600" href="#">Workshops</a>
            <a className="hover:text-indigo-600" href="#">Wedding</a>
            <a className="hover:text-indigo-600" href="/about">About</a>
          </nav>

          <button className="rounded-full bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700">
            Login
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Camera Rentals & Pro Gear Marketplace
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Rent • Buy • Workshops • Wedding Photography Services
          </p>

          <div className="mt-8 flex gap-4">
            <button className="rounded-full bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700">
              Rent Now
            </button>
            <button className="rounded-full border border-slate-300 px-6 py-3 hover:border-indigo-600 hover:text-indigo-600">
              Buy Cameras
            </button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="h-72 rounded-3xl bg-gradient-to-br from-indigo-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center text-6xl">
          📷 🎥
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h3 className="text-2xl font-semibold mb-8">Browse Categories</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { title: "DSLR Cameras", icon: "📸" },
            { title: "Mirrorless", icon: "🎥" },
            { title: "Lenses", icon: "🔍" },
            { title: "Accessories", icon: "🎒" },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-slate-200 dark:border-slate-800 hover:border-indigo-600 transition"
            >
              <div className="text-3xl">{item.icon}</div>
              <h4 className="mt-4 font-medium">{item.title}</h4>
              <p className="mt-2 text-sm text-slate-500">
                Explore premium gear
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Rentals */}
      <section className="mx-auto max-w-7xl px-6 py-16 bg-slate-50 dark:bg-slate-900/40 rounded-3xl">
        <h3 className="text-2xl font-semibold mb-8">Popular Rentals</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Sony A7 IV", price: "₹1,200 / day" },
            { name: "Canon EOS R6", price: "₹1,100 / day" },
            { name: "DJI Ronin Gimbal", price: "₹800 / day" },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-slate-200 dark:border-slate-800"
            >
              <div className="h-40 rounded-xl bg-gradient-to-br from-indigo-100 to-slate-100 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center text-4xl">
                📷
              </div>
              <h4 className="mt-4 font-medium">{item.name}</h4>
              <p className="text-sm text-slate-500">{item.price}</p>
              <button className="mt-4 w-full rounded-full bg-indigo-600 py-2 text-white hover:bg-indigo-700">
                Rent Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Buy */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h3 className="text-2xl font-semibold mb-8">Buy New Gear</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Canon EOS R8", price: "₹1,65,000" },
            { name: "Sony FX30", price: "₹1,80,000" },
            { name: "Nikon Z6 II", price: "₹1,75,000" },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6 hover:border-indigo-600 transition"
            >
              <div className="text-3xl">🛒</div>
              <h4 className="mt-4 font-medium">{item.name}</h4>
              <p className="text-sm text-slate-500">{item.price}</p>
              <button className="mt-4 w-full rounded-full border border-indigo-600 py-2 text-indigo-600 hover:bg-indigo-600 hover:text-white transition">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-indigo-600 text-white p-8">
            <h4 className="text-xl font-semibold">Wedding Photography</h4>
            <p className="mt-2 text-indigo-100">
              Top-rated professional photographers
            </p>
          </div>

          <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 border border-slate-200 dark:border-slate-800">
            <h4 className="text-xl font-semibold">Photography Workshops</h4>
            <p className="mt-2 text-slate-500">
              Learn from industry experts
            </p>
          </div>

          <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 border border-slate-200 dark:border-slate-800">
            <h4 className="text-xl font-semibold">Corporate Shoots</h4>
            <p className="mt-2 text-slate-500">
              Studio & outdoor services
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-sm text-slate-500">
        © 2026 CamRent. All rights reserved.
      </footer>
    </div>
  );
}
