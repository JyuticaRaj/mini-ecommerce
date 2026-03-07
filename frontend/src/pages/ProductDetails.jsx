import { useParams } from "react-router-dom";
import products from "../data/products";


    
 export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover"
      />

      <div className="p-4">
        <h3 className="font-bold text-lg">{product.name}</h3>
        <p className="text-gray-500 capitalize">{product.category}</p>

        <div className="flex items-center justify-between mt-3">
          <span className="text-orange-600 font-bold">₹{product.price}</span>

          <button
            onClick={() => onAddToCart(product)}
            className="bg-black text-white px-4 py-1 rounded-lg"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}