import { Link } from "react-router-dom";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-lg transition">
      <div className="rounded-xl overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-40 w-full object-cover"
        />
      </div>

      <div className="mt-3">
        <h2 className="text-lg font-extrabold text-slate-900">
          {product.name}
        </h2>
        <p className="text-slate-500 text-sm capitalize">{product.category}</p>

        <div className="mt-2 flex items-center justify-between">
          <p className="text-orange-600 font-extrabold text-lg">
            ₹{product.price}
          </p>
          <span className="text-xs font-bold px-2 py-1 rounded-full bg-orange-100 text-orange-700">
            Fresh
          </span>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 bg-black text-white px-3 py-2 rounded-xl font-semibold hover:bg-black/90"
          >
            Add
          </button>

          <Link
            to={`/product/${product.id}`}
            className="px-3 py-2 rounded-xl bg-slate-100 font-semibold hover:bg-slate-200"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}