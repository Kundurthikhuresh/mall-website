import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">

      {/* ================= HERO SECTION ================= */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <div className="flex gap-2 mb-8">
              {["New Arrivals", "Best Sellers", "Limited Edition"].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-medium hover:bg-gray-200 transition cursor-pointer"
                >
                  {item}
                </span>
              ))}
            </div>

            <h1 className="text-5xl lg:text-6xl font-light tracking-tight text-gray-900 mb-6">
              Welcome to{" "}
              <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                MallShop
              </span>
            </h1>

            <p className="text-xl text-gray-500 mb-8 leading-relaxed max-w-lg">
              Discover the latest trends in fashion and technology.
              Curated collections for the modern lifestyle.
            </p>

            {/* Categories */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { name: "Clothing", items: "2.5k+", icon: "👕" },
                { name: "Footwear", items: "1.2k+", icon: "👟" },
                { name: "Electronics", items: "850+", icon: "📱" }
              ].map((category) => (
                <div key={category.name} className="bg-gray-50 rounded-xl p-4 hover:shadow-md transition">
                  <span className="text-2xl mb-2 block">{category.icon}</span>
                  <h3 className="font-medium text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.items} items</p>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition shadow-lg">
                Shop Collection
              </button>
              <button className="px-8 py-4 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition">
                How It Works →
              </button>
            </div>
          </div>

          {/* Right Showcase */}
          <div className="relative flex justify-center">
            <div className="relative w-[400px] h-[500px]">
              <Image
                src="/images/shirt1.webp"
                alt="shirt"
                fill
                priority
                className="object-contain rounded-3xl shadow-2xl"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4">
              <p className="text-sm text-gray-500">Best Seller</p>
              <p className="font-semibold text-gray-900">Premium T-Shirt</p>
              <p className="text-gray-700 font-bold">$49.00</p>
            </div>
          </div>

        </div>

        {/* Brand Strip */}
        <div className="mt-24 pt-12 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-400 mb-6">Trusted by leading brands</p>
          <div className="flex justify-center gap-12 opacity-50">
            {["Brand A", "Brand B", "Brand C", "Brand D", "Brand E"].map((brand) => (
              <span key={brand} className="text-lg font-medium text-gray-400">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>


      {/* ================= FEATURES ================= */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: "🚚", title: "Free Delivery", desc: "On orders over $50" },
            { icon: "✨", title: "Premium Quality", desc: "100% authentic products" },
            { icon: "💬", title: "24/7 Support", desc: "Dedicated customer service" }
          ].map((item) => (
            <div key={item.title}>
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 text-2xl">
                {item.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-gray-50 p-4 rounded-2xl hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 rounded-xl mb-4"></div>
                <h4 className="font-semibold">Product Name</h4>
                <p className="text-gray-500 text-sm">$99.00</p>
                <button className="mt-4 w-full py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= TRENDING ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Trending Now</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="relative group">
                <div className="h-64 bg-gray-200 rounded-2xl"></div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition rounded-2xl flex items-center justify-center">
                  <button className="px-6 py-3 bg-white rounded-xl">
                    View Product
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= PROMO ================= */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-700 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Get 20% Off on Your First Order</h2>
        <p className="mb-6">Use code <span className="font-semibold">WELCOME20</span></p>
        <button className="px-8 py-3 bg-white text-gray-900 rounded-xl font-medium hover:bg-gray-200 transition">
          Shop Now
        </button>
      </section>


      {/* ================= TESTIMONIALS ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">What Our Customers Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-gray-50 p-6 rounded-2xl shadow-sm">
                <p className="text-gray-600 mb-4">
                  "Amazing shopping experience. Quality products and fast delivery!"
                </p>
                <div className="font-semibold">John Doe</div>
                <div className="text-yellow-400">★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= NEWSLETTER ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-gray-500 mb-8">Stay updated with latest offers</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 border rounded-xl w-full sm:w-auto"
            />
            <button className="px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}