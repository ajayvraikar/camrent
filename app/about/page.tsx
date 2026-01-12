import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* Page Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/">
            <h1 className="text-xl font-bold text-indigo-600 cursor-pointer">
              📸 CamRent
            </h1>
          </Link>

          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a className="hover:text-indigo-600" href="#">
              Rent
            </a>
            <a className="hover:text-indigo-600" href="#">
              Buy
            </a>
            <a className="hover:text-indigo-600" href="#">
              Workshops
            </a>
            <a className="hover:text-indigo-600" href="#">
              Wedding
            </a>
            <a className="hover:text-indigo-600" href="/about">
              About
            </a>
          </nav>

          <button className="rounded-full bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700">
            Login
          </button>
        </div>
      </header>
      <section className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h1 className="text-4xl font-bold text-indigo-600">About CamRent</h1>
          <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
            Your trusted marketplace for professional camera rentals, gear
            purchases, workshops, and photography services.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-semibold">Who We Are</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">
            CamRent was built to empower photographers, filmmakers, and creators
            by making professional camera equipment accessible and affordable.
            Whether you’re shooting a wedding, a short film, or learning the
            craft, we’ve got you covered.
          </p>
          <p className="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">
            We combine rental, e-commerce, and professional services into one
            seamless platform.
          </p>
        </div>

        <div className="h-72 rounded-3xl bg-gradient-to-br from-indigo-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center text-6xl">
          📸 🎥
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
            <h3 className="text-xl font-semibold text-indigo-600">
              Our Mission
            </h3>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              To simplify access to professional photography and videography
              equipment while supporting creators at every stage of their
              journey.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
            <h3 className="text-xl font-semibold text-indigo-600">
              Our Vision
            </h3>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              To become India’s most trusted platform for camera rentals,
              creative learning, and professional photography services.
            </p>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="mx-auto max-w-7xl px-6 py-20 bg-slate-50 dark:bg-slate-900/40 rounded-3xl">
        <h2 className="text-3xl font-semibold mb-12 text-center">
          What We Offer
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              title: "Camera Rentals",
              desc: "DSLR, mirrorless, lenses & accessories on flexible plans",
              icon: "📷",
            },
            {
              title: "Buy Gear",
              desc: "Brand new cameras & accessories from trusted brands",
              icon: "🛒",
            },
            {
              title: "Workshops",
              desc: "Hands-on learning with industry professionals",
              icon: "🎓",
            },
            {
              title: "Wedding Services",
              desc: "Book verified photographers & cinematographers",
              icon: "💍",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-slate-200 dark:border-slate-800"
            >
              <div className="text-3xl">{item.icon}</div>
              <h4 className="mt-4 font-medium">{item.title}</h4>
              <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-3xl font-semibold mb-12">Why Choose CamRent?</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Verified & well-maintained gear",
            "Affordable pricing with flexible rental periods",
            "Trusted professionals & instructors",
            "Simple booking & secure payments",
            "Support for creators at every level",
            "Pan-India service expansion roadmap",
          ].map((point) => (
            <div
              key={point}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6"
            >
              <p className="text-slate-700 dark:text-slate-300">✔ {point}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-indigo-600 text-white p-12 text-center">
          <h2 className="text-3xl font-bold">
            Ready to create something amazing?
          </h2>
          <p className="mt-4 text-indigo-100">
            Rent gear, buy equipment, or book professionals today.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <button className="rounded-full bg-white px-6 py-3 text-indigo-600 font-medium">
              Explore Rentals
            </button>
            <button className="rounded-full border border-white/40 px-6 py-3">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
