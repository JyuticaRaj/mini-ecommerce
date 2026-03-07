import { useContext, useMemo, useState } from "react";
import { CartContext } from "../context/CartContext";
import productsData from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const { addToCart } = useContext(CartContext);

  const [location, setLocation] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    const set = new Set(productsData.map((p) => p.category));
    return ["all", ...Array.from(set)];
  }, []);

  const filteredProducts = productsData.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || p.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="bg-[#f97316]">
        <div className="max-w-6xl mx-auto px-5 py-5">
          {/* Hero container */}
          <div className="rounded-2xl bg-[#f97316] border border-white/20 px-4 py-4">
            {/* Top Grid: left image / center / right image */}
            <div className="grid lg:grid-cols-12 gap-5 items-center">
              {/* Left Image */}
              <div className="hidden lg:block lg:col-span-3">
                <div className="h-[170px] rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=90"
                    alt="vegetables"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Center Content */}
              <div className="lg:col-span-6">
                <div className="max-w-2xl mx-auto text-center">
                  <h1 className="text-white font-extrabold text-2xl sm:text-3xl leading-tight">
                    Order groceries. Discover fresh items. Get it fast!
                  </h1>

                  {/* SEARCH ROW (always separate row) */}
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 shadow">
                      <span className="text-orange-600">📍</span>
                      <input
                        className="w-full outline-none text-sm text-slate-700 placeholder:text-slate-400"
                        placeholder="Enter delivery location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                      <span className="text-slate-400">▾</span>
                    </div>

                    <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 shadow">
                      <input
                        className="w-full outline-none text-sm text-slate-700 placeholder:text-slate-400"
                        placeholder="Search groceries..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                      <span className="text-slate-400">🔍</span>
                    </div>
                  </div>

                  {/* PROMO BOXES (below search with BIG GAP + BIG GAP between boxes) */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    <div className="bg-white rounded-2xl p-5 shadow-lg min-h-[140px]">
                      <p className="text-slate-900 font-extrabold text-base">
                        INSTANT GROCERY
                      </p>
                      <p className="text-slate-500 text-sm mt-1">
                        Fresh items at your door
                      </p>
                      <span className="inline-flex mt-3 px-3 py-1 rounded-full bg-orange-100 text-orange-700 font-bold text-xs">
                        UPTO 60% OFF
                      </span>
                      <p className="text-slate-600 text-xs mt-3">
                        Fruits • Vegetables • Dairy • Snacks
                      </p>
                    </div>

                    <div className="bg-white rounded-2xl p-5 shadow-lg min-h-[140px]">
                      <p className="text-slate-900 font-extrabold text-base">
                        DAILY ESSENTIALS
                      </p>
                      <p className="text-slate-500 text-sm mt-1">
                        Everything you need everyday
                      </p>
                      <span className="inline-flex mt-3 px-3 py-1 rounded-full bg-orange-100 text-orange-700 font-bold text-xs">
                        FAST DELIVERY
                      </span>
                      <p className="text-slate-600 text-xs mt-3">
                        Rice • Oil • Spices • Cleaning
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Image */}
              <div className="hidden lg:block lg:col-span-3">
                <div className="h-[170px] rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1601599561213-832382fd07ba?w=1200&q=90"
                    alt="grocery"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Category Chips */}
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition
                    ${
                      category === cat
                        ? "bg-black text-white border-black"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                >
                  {cat === "all" ? "All" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="max-w-6xl mx-auto px-6 py-7">
        <div className="flex items-end justify-between gap-3 flex-wrap">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Popular Grocery Items
          </h2>

          <p className="text-slate-500">
            Showing:{" "}
            <span className="font-semibold text-slate-700">
              {category === "all" ? "All categories" : category}
            </span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-10 text-center text-slate-500">
            No items found. Try another search.
          </div>
        )}
      </section>
    </div>
  );
}