import React from "react";

export default function CartItem({ item, removeFromCart }) {
  return (
    <div className="flex items-center justify-between bg-white border rounded-xl p-4 shadow-sm">
      
      {/* Product Left Section */}
      <div className="flex items-center gap-4">
        {/* Product Image */}
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 object-cover rounded-lg"
        />

        {/* Product Info */}
        <div>
          <h2 className="font-bold text-slate-900">{item.name}</h2>
          <p className="text-sm text-slate-500 capitalize">{item.category}</p>
        </div>
      </div>

      {/* Price and Remove Button */}
      <div className="flex items-center gap-4">
        <p className="text-lg font-extrabold text-orange-600">
          ₹{item.price}
        </p>

        <button
          onClick={() => removeFromCart(item.id)}
          className="px-3 py-1 rounded-lg bg-red-100 text-red-600 font-semibold hover:bg-red-200 transition"
        >
          Remove
        </button>
      </div>

    </div>
  );
}